import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User, Phone, MapPin, Save, CheckCircle2, AlertCircle,
  Shield, Edit3, Globe, Building, CreditCard
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { authService } from '../../services/authService';
import { getDistrictsForState } from '../../utils/districts';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
];

const Profile = () => {
  const { profile, refreshProfile } = useAuth();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    state: '',
    district: '',
    aadhaar: ''
  });

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || '',
        phone: profile.phone || '',
        address: profile.address || '',
        state: profile.state || '',
        district: profile.district || '',
        aadhaar: profile.aadhaar || ''
      });
    }
  }, [profile]);

  const handleChange = (field, value) => {
    setForm(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'state') {
        updated.district = ''; // Reset district when state changes
      }
      return updated;
    });
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError('Name is required.'); return; }
    if (!form.phone.trim()) { setError('Phone number is required.'); return; }
    if (!form.state) { setError('State is required.'); return; }
    if (!form.district) { setError('District is required.'); return; }
    
    // Aadhaar check
    if (form.aadhaar && form.aadhaar.replace(/\s/g, '').length !== 12) {
      setError('Aadhaar number must be exactly 12 digits.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await authService.updateProfile(form);
      if (refreshProfile) await refreshProfile();
      setSaved(true);
      setTimeout(() => setSaved(false), 3500);
    } catch (err) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const inputBase = {
    width: '100%',
    padding: '14px 16px 14px 48px',
    border: '2px solid #E2E8F0',
    borderRadius: '12px',
    fontSize: '14px',
    color: '#0F172A',
    outline: 'none',
    fontFamily: "'Inter', sans-serif",
    background: 'white',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    fontWeight: '700',
    color: '#64748B',
    marginBottom: '8px',
    letterSpacing: '0.08em',
    textTransform: 'uppercase'
  };

  const iconWrap = {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    color: '#94A3B8'
  };

  const districtsList = getDistrictsForState(form.state);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", maxWidth: '780px', margin: '0 auto', padding: '0 16px 40px' }}>

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '32px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '52px', height: '52px',
            background: 'linear-gradient(135deg, #0B3D91, #1A73E8)',
            borderRadius: '16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(11,61,145,0.25)'
          }}>
            <User size={24} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
              My Profile Settings
            </h1>
            <p style={{ fontSize: '13px', color: '#64748B', marginTop: '3px' }}>
              Update your account details and residential particulars
            </p>
          </div>
        </div>
      </motion.div>

      {/* Profile Identity Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        style={{
          background: 'linear-gradient(135deg, #0B3D91 0%, #1A73E8 60%, #16A34A 100%)',
          borderRadius: '20px',
          padding: '28px',
          marginBottom: '24px',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          flexWrap: 'wrap',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{
          position: 'absolute', top: '-40px', right: '-40px',
          width: '180px', height: '180px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '50%'
        }} />
        <div style={{
          width: '72px', height: '72px',
          background: 'rgba(255,255,255,0.18)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          border: '3px solid rgba(255,255,255,0.3)',
          backdropFilter: 'blur(6px)'
        }}>
          <User size={32} color="white" />
        </div>
        <div style={{ flex: 1, zIndex: 1 }}>
          <div style={{ fontSize: '20px', fontWeight: '800', lineHeight: 1.2 }}>
            {profile?.name || 'Citizen User'}
          </div>
          <div style={{ fontSize: '13px', opacity: 0.8, marginTop: '4px' }}>
            {profile?.email}
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '10px', flexWrap: 'wrap' }}>
            {profile?.state && (
              <span style={{
                padding: '4px 12px',
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '100px',
                fontSize: '11px',
                fontWeight: '700',
                letterSpacing: '0.04em',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                📍 {profile.district ? `${profile.district}, ` : ''}{profile.state}
              </span>
            )}
            <span style={{
              padding: '4px 12px',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: '700',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              🛡 Verified Citizen
            </span>
          </div>
        </div>
      </motion.div>

      {/* Edit Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        style={{
          background: 'white',
          borderRadius: '20px',
          border: '1px solid #E2E8F0',
          padding: '32px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px', paddingBottom: '20px', borderBottom: '1px solid #F1F5F9' }}>
          <Edit3 size={18} color="#0B3D91" />
          <h2 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
            Edit Personal Details
          </h2>
          <div style={{ marginLeft: 'auto', fontSize: '11px', color: '#94A3B8', fontWeight: '600' }}>
            * Required fields
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="profile-grid">

            {/* Full Name */}
            <div>
              <label style={labelStyle}>Full Name *</label>
              <div style={{ position: 'relative' }}>
                <div style={iconWrap}><User size={16} /></div>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => handleChange('name', e.target.value)}
                  placeholder="Your full legal name"
                  required
                  style={inputBase}
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label style={labelStyle}>Phone Number *</label>
              <div style={{ position: 'relative' }}>
                <div style={iconWrap}><Phone size={16} /></div>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => handleChange('phone', e.target.value)}
                  placeholder="10-digit mobile number"
                  required
                  style={inputBase}
                />
              </div>
            </div>

            {/* Aadhaar Number */}
            <div>
              <label style={labelStyle}>Aadhaar Card Number</label>
              <div style={{ position: 'relative' }}>
                <div style={iconWrap}><CreditCard size={16} /></div>
                <input
                  type="text"
                  value={form.aadhaar}
                  onChange={e => handleChange('aadhaar', e.target.value)}
                  placeholder="12-digit UID number"
                  style={inputBase}
                />
              </div>
            </div>

            {/* State */}
            <div>
              <label style={labelStyle}>State of Residence *</label>
              <div style={{ position: 'relative' }}>
                <div style={iconWrap}><Globe size={16} /></div>
                <select
                  value={form.state}
                  onChange={e => handleChange('state', e.target.value)}
                  required
                  style={{ ...inputBase, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none' }}
                >
                  <option value="">Select your state</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* District Dropdown Selector */}
            <div>
              <label style={labelStyle}>District *</label>
              <div style={{ position: 'relative' }}>
                <div style={iconWrap}><Building size={16} /></div>
                <select
                  value={form.district}
                  onChange={e => handleChange('district', e.target.value)}
                  required
                  disabled={!form.state}
                  style={{ ...inputBase, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none' }}
                >
                  <option value="">Select your district</option>
                  {districtsList.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>
              </div>
            </div>

          </div>

          {/* Address — full width */}
          <div style={{ marginTop: '20px' }}>
            <label style={labelStyle}>Residential Address</label>
            <div style={{ position: 'relative' }}>
              <div style={{ ...iconWrap, top: '18px', transform: 'none' }}>
                <MapPin size={16} />
              </div>
              <textarea
                value={form.address}
                onChange={e => handleChange('address', e.target.value)}
                placeholder="Door No, Street, Village/Town, District, Pincode"
                rows={3}
                style={{
                  ...inputBase,
                  padding: '14px 16px 14px 48px',
                  resize: 'vertical',
                  minHeight: '90px',
                  lineHeight: '1.6'
                }}
              />
            </div>
          </div>

          {/* Read-only email note */}
          <div style={{
            marginTop: '16px',
            padding: '12px 16px',
            background: '#F8FAFC',
            borderRadius: '10px',
            border: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <Shield size={14} color="#94A3B8" />
            <span style={{ fontSize: '12px', color: '#64748B' }}>
              <strong>Email address</strong> is linked to your identity dossier and cannot be edited.
            </span>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: '16px',
                padding: '12px 16px',
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#DC2626',
                fontSize: '13px',
                fontWeight: '600'
              }}
            >
              <AlertCircle size={16} />
              {error}
            </motion.div>
          )}

          {/* Success Message */}
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: '16px',
                padding: '12px 16px',
                background: '#F0FDF4',
                border: '1px solid #BBF7D0',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#16A34A',
                fontSize: '13px',
                fontWeight: '700'
              }}
            >
              <CheckCircle2 size={16} />
              Profile updated successfully!
            </motion.div>
          )}

          {/* Submit Button */}
          <div style={{ marginTop: '28px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <motion.button
              type="submit"
              disabled={saving}
              whileHover={{ scale: saving ? 1 : 1.03 }}
              whileTap={{ scale: saving ? 1 : 0.97 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '13px 32px',
                background: saving
                  ? '#94A3B8'
                  : 'linear-gradient(135deg, #0B3D91, #1A73E8)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '700',
                cursor: saving ? 'not-allowed' : 'pointer',
                boxShadow: saving ? 'none' : '0 8px 20px rgba(11,61,145,0.3)',
                transition: 'all 0.2s ease',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              <Save size={16} />
              {saving ? 'Saving Profile...' : 'Save Changes'}
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Embedded responsive styles */}
      <style>{`
        .profile-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        @media (max-width: 640px) {
          .profile-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;
