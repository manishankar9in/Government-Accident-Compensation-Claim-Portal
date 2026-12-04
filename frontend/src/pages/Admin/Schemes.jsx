import React, { useEffect, useState } from 'react';
import { 
  Plus, Search, Briefcase,
  MapPin, Edit3, Trash2,
  CheckCircle2, AlertCircle, Image as ImageIcon, Tag
} from 'lucide-react';
import { motion } from 'framer-motion';
import { schemeService } from '../../services/schemeService';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import useAuth from '../../hooks/useAuth';
import api from '../../services/api';
import { getSchemePosterUrl } from '../../utils/schemeMedia';

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Andaman and Nicobar Islands','Chandigarh','Delhi',
  'Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'
];

const ACCIDENT_TYPES = [
  'Road Accident',
  'Railway Accident',
  'Workplace / Industrial',
  'Natural Disaster',
  'Aviation Accident',
  'Marine / Waterways',
  'Fire Accident',
  'Other'
];

const UNIVERSAL_SCHEME_STATES = new Set([
  'central',
  'all india',
  'all states',
  'national highways',
  'disaster affected areas'
]);

const isUniversalSchemeState = (state) => UNIVERSAL_SCHEME_STATES.has((state || '').toLowerCase());

const EMPTY_FORM = {
  schemeName: '',
  state: '',
  authorizedAmount: '',
  description: '',
  eligibility: '',
  accidentType: '',
  imageUrl: ''
};

const AdminSchemes = () => {
  const { profile } = useAuth();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingScheme, setEditingScheme] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [formData, setFormData] = useState({ ...EMPTY_FORM });
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      alert('File size exceeds 5MB limit.');
      return;
    }

    setUploading(true);
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await api.post('/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data && res.data.url) {
        setFormData(prev => ({ ...prev, imageUrl: res.data.url }));
      }
    } catch (err) {
      console.error('Image upload failed:', err);
      alert('Failed to upload scheme poster image.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => { fetchSchemes(); }, []);

  const fetchSchemes = async () => {
    try {
      const data = await schemeService.getAllSchemes();
      setSchemes(data.schemes || []);
    } catch (err) {
      console.error('Failed to fetch schemes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (scheme = null) => {
    setSubmitError('');
    setSubmitSuccess(false);
    if (scheme) {
      setEditingScheme(scheme);
      setFormData({
        schemeName: scheme.schemeName || scheme.title || '',
        state: scheme.state || '',
        authorizedAmount: scheme.authorizedAmount || scheme.amount || '',
        description: scheme.description || '',
        eligibility: scheme.eligibility || scheme.eligibilityDescription || '',
        accidentType: scheme.accidentType || '',
        imageUrl: scheme.imageUrl || scheme.posterUrl || ''
      });
    } else {
      setEditingScheme(null);
      setFormData({
        ...EMPTY_FORM,
        state: profile?.role === 'officer' ? (profile.state || '') : ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSubmitError('');
    setSubmitSuccess(false);
    setEditingScheme(null);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.schemeName.trim()) { setSubmitError('Scheme name is required.'); return; }
    if (!formData.state) { setSubmitError('Please select a state jurisdiction.'); return; }
    if (!formData.authorizedAmount || Number(formData.authorizedAmount) <= 0) {
      setSubmitError('Please enter a valid authorized amount.'); return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      if (editingScheme) {
        await schemeService.updateScheme(editingScheme._id, formData);
      } else {
        await schemeService.createScheme(formData);
      }
      setSubmitSuccess(true);
      await fetchSchemes();
      setTimeout(() => {
        handleCloseModal();
      }, 900);
    } catch (err) {
      console.error('Scheme save error:', err);
      const msg = err?.response?.data?.message || 'Failed to save scheme. Please check your connection and try again.';
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this scheme?')) {
      try {
        await schemeService.deleteScheme(id);
        fetchSchemes();
      } catch (err) {
        console.error('Delete failure:', err);
      }
    }
  };

  const filteredSchemes = schemes.filter(s => {
    const isOfficer = profile?.role === 'officer';
    if (isOfficer && profile?.state && !isUniversalSchemeState(s.state)) {
      if (s.state?.toLowerCase() !== profile.state.toLowerCase()) return false;
    }
    const name = s.schemeName || s.title || '';
    const state = s.state || '';
    return (
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      state.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const columns = [
    {
      header: 'Scheme',
      accessor: 'schemeName',
      cell: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {getSchemePosterUrl(row) ? (
            <img
              src={getSchemePosterUrl(row)}
              alt=""
              style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0, border: '1px solid #E2E8F0', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}
              onError={e => { e.target.style.display = 'none'; }}
            />
          ) : (
            <div style={{ width: '40px', height: '40px', background: '#F0F4FF', color: '#0B3D91', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Briefcase size={18} />
            </div>
          )}
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A', lineHeight: '1.3' }}>
              {row.schemeName || row.title}
            </div>
            <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px' }}>
              {row.accidentType || 'General'}
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'State',
      accessor: 'state',
      cell: (row) => (
        <span style={{ fontSize: '12px', fontWeight: '600', color: '#4B5563', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <MapPin size={12} color="#16A34A" /> {row.state}
        </span>
      )
    },
    {
      header: 'Amount (INR)',
      accessor: 'amount',
      cell: (row) => (
        <span style={{ fontSize: '13px', fontWeight: '800', color: '#16A34A' }}>
          ₹{Number(row.authorizedAmount || row.amount || 0).toLocaleString('en-IN')}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions',
      cell: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
          <button onClick={() => handleOpenModal(row)}
            style={{ border: 'none', background: '#F0F4FF', borderRadius: '6px', cursor: 'pointer', padding: '6px', color: '#0B3D91' }} title="Edit">
            <Edit3 size={14} />
          </button>
          <button onClick={() => handleDelete(row._id)}
            style={{ border: 'none', background: '#FFF0F0', borderRadius: '6px', cursor: 'pointer', padding: '6px', color: '#DC2626' }} title="Delete">
            <Trash2 size={14} />
          </button>
        </div>
      )
    }
  ];

  /* ─── Inline style constants ─── */
  const labelStyle = {
    display: 'block',
    fontSize: '10.5px',
    fontWeight: '700',
    color: '#64748B',
    marginBottom: '6px',
    letterSpacing: '0.07em',
    textTransform: 'uppercase'
  };

  const inputStyle = {
    width: '100%',
    padding: '11px 13px',
    border: '1.5px solid #E2E8F0',
    borderRadius: '10px',
    fontSize: '13px',
    color: '#0F172A',
    outline: 'none',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    background: 'white',
    transition: 'border-color 0.2s, box-shadow 0.2s'
  };

  const focusHandlers = {
    onFocus: e => { e.target.style.borderColor = '#1A73E8'; e.target.style.boxShadow = '0 0 0 3px rgba(26,115,232,0.12)'; },
    onBlur: e => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontFamily: "'Inter', sans-serif" }}>

      {/* Header */}
      <div style={{
        background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px',
        padding: '20px 24px', display: 'flex', flexWrap: 'wrap',
        alignItems: 'center', justifyContent: 'space-between', gap: '14px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
      }}>
        <div>
          <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
            Compensation Schemes Registry
          </h2>
          <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px', margin: '4px 0 0' }}>
            Manage ex-gratia accident compensation schemes
          </p>
        </div>
        <button onClick={() => handleOpenModal()}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 20px', background: 'linear-gradient(135deg, #0B3D91, #1A73E8)',
            color: 'white', border: 'none', borderRadius: '10px',
            fontSize: '13px', fontWeight: '700', cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(11,61,145,0.25)', fontFamily: 'inherit'
          }}
        >
          <Plus size={16} /> Create New Scheme
        </button>
      </div>

      {/* Search + count */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ position: 'relative', flex: '1', maxWidth: '360px', minWidth: '200px' }}>
          <Search size={15} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          <input
            placeholder="Search by name or state..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px 12px 10px 36px', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#6B7280' }}>
          Active schemes: <strong style={{ color: '#0F172A' }}>{schemes.length}</strong>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <DataTable columns={columns} data={filteredSchemes} isLoading={loading} />
      </div>

      {/* Modal */}
      <Modal
        title={editingScheme ? 'Edit Compensation Scheme' : 'Create New Compensation Scheme'}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>

          {/* Row 1: Scheme Name + State */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={labelStyle}>Scheme Name *</label>
              <input
                style={inputStyle}
                {...focusHandlers}
                placeholder="e.g. State Bus Accident Mandate"
                value={formData.schemeName}
                onChange={e => handleChange('schemeName', e.target.value)}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>State / Central Jurisdiction *</label>
              {profile?.role === 'officer' ? (
                <input
                  style={{ ...inputStyle, background: '#F8FAFC', cursor: 'not-allowed', color: '#374151' }}
                  value={formData.state}
                  disabled
                />
              ) : (
                <select
                  style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none' }}
                  {...focusHandlers}
                  value={formData.state}
                  onChange={e => handleChange('state', e.target.value)}
                  required
                >
                  <option value="">Select State / Central</option>
                  <option value="Central">Central Government</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              )}
            </div>
          </div>

          {/* Row 2: Accident Type + Authorized Amount */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={labelStyle}>Accident Type</label>
              <select
                style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none' }}
                {...focusHandlers}
                value={formData.accidentType}
                onChange={e => handleChange('accidentType', e.target.value)}
              >
                <option value="">Select Accident Type</option>
                {ACCIDENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Authorized Amount (INR) *</label>
              <input
                style={inputStyle}
                {...focusHandlers}
                type="number"
                placeholder="e.g. 200000"
                value={formData.authorizedAmount}
                onChange={e => handleChange('authorizedAmount', e.target.value)}
                required
                min="1"
              />
            </div>
          </div>

          {/* Row 3: Eligibility — full width */}
          <div style={{ marginBottom: '16px' }}>
            <label style={labelStyle}>Eligibility Requirement *</label>
            <input
              style={inputStyle}
              {...focusHandlers}
              placeholder="e.g. Passengers holding valid tickets on state-operated buses"
              value={formData.eligibility}
              onChange={e => handleChange('eligibility', e.target.value)}
              required
            />
          </div>

          {/* Row 4: Image URL & Local Upload — full width */}
          <div style={{ marginBottom: '16px' }}>
            <label style={labelStyle}>Scheme Poster / Image</label>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
              <input
                style={{ ...inputStyle, flex: 1, minWidth: '200px', marginBottom: 0 }}
                {...focusHandlers}
                type="url"
                placeholder="https://example.com/scheme-poster.jpg"
                value={formData.imageUrl}
                onChange={e => handleChange('imageUrl', e.target.value)}
              />
              <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '700' }}>OR</span>
              <div style={{ position: 'relative' }}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  id="scheme-poster-upload"
                />
                <label
                  htmlFor="scheme-poster-upload"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    padding: '11px 16px', background: '#F1F5F9', border: '1px solid #CBD5E1',
                    borderRadius: '8px', fontSize: '13px', fontWeight: '700', color: '#475569',
                    cursor: uploading ? 'not-allowed' : 'pointer',
                  }}
                >
                  {uploading ? 'Uploading...' : 'Upload Image'}
                </label>
              </div>
            </div>
            
            {formData.imageUrl && (
              <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img
                  src={getSchemePosterUrl({ posterUrl: formData.imageUrl, imageUrl: formData.imageUrl })}
                  alt="Preview"
                  style={{ height: '80px', width: '120px', borderRadius: '8px', border: '1px solid #E2E8F0', objectFit: 'cover', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <span style={{ fontSize: '11px', color: '#6B7280' }}>Poster preview — visible to citizens on Schemes page</span>
              </div>
            )}
          </div>

          {/* Row 5: Description — full width */}
          <div style={{ marginBottom: '16px' }}>
            <label style={labelStyle}>Description *</label>
            <textarea
              style={{ ...inputStyle, minHeight: '90px', resize: 'vertical', lineHeight: '1.6' }}
              {...focusHandlers}
              placeholder="Provide detailed ex-gratia policy descriptions, coverage scope, and terms..."
              value={formData.description}
              onChange={e => handleChange('description', e.target.value)}
              required
            />
          </div>

          {/* Error / Success */}
          {submitError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ marginBottom: '12px', padding: '11px 14px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#DC2626', fontSize: '12px', fontWeight: '600' }}
            >
              <AlertCircle size={14} /> {submitError}
            </motion.div>
          )}

          {submitSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ marginBottom: '12px', padding: '11px 14px', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#16A34A', fontSize: '12px', fontWeight: '700' }}
            >
              <CheckCircle2 size={14} /> Scheme saved successfully!
            </motion.div>
          )}

          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid #F1F5F9', paddingTop: '18px', flexWrap: 'wrap' }}>
            <button type="button" onClick={handleCloseModal}
              style={{ padding: '10px 22px', background: 'white', border: '1.5px solid #D1D5DB', borderRadius: '10px', fontSize: '13px', fontWeight: '700', color: '#374151', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              Cancel
            </button>
            <button type="submit" disabled={submitting || submitSuccess}
              style={{
                padding: '10px 28px',
                background: submitSuccess ? '#16A34A' : submitting ? '#94A3B8' : 'linear-gradient(135deg, #0B3D91, #1A73E8)',
                color: 'white', border: 'none', borderRadius: '10px',
                fontSize: '13px', fontWeight: '700',
                cursor: (submitting || submitSuccess) ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit',
                boxShadow: (submitting || submitSuccess) ? 'none' : '0 4px 14px rgba(11,61,145,0.25)'
              }}
            >
              {submitSuccess ? '✓ Saved!' : submitting ? 'Saving...' : editingScheme ? 'Update Scheme' : 'Create Scheme'}
            </button>
          </div>

          {/* Responsive fix for small screens */}
          <style>{`
            @media (max-width: 520px) {
              form > div[style*="grid-template-columns: 1fr 1fr"] {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSchemes;
