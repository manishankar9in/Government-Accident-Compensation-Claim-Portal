import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  FileText, ShieldCheck, MapPin, Briefcase, Calendar, 
  User, Database, Upload, Send, ChevronRight, AlertCircle, Phone, 
  Activity, HeartPulse, AlertTriangle, IndianRupee, FileCheck, Landmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../../hooks/useAuth';
import { claimService } from '../../services/claimService';
import { schemeService } from '../../services/schemeService';
import { getDistrictsForState } from '../../utils/districts';

const SubmitClaim = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [schemes, setSchemes] = useState([]);

  // Form states aligned with MongoDB Schema
  const [formData, setFormData] = useState({
    claimantName: '',
    phone: '',
    relation: 'Spouse',
    address: '',
    state: '',
    district: '',
    
    deceasedName: '',
    dateOfDeath: '',
    deathCertificateNumber: '',
    
    accidentType: 'Road Accident',
    vehicleNumber: '',
    accidentLocation: '',
    accidentDateTime: '',
    policeFirNumber: '',
    
    // Dynamic fields based on accident type
    trainNumber: '',
    railwayZone: '',
    busNumber: '',
    busRoute: '',
    disasterType: '',
    flightNumber: '',
    airline: '',
    otherDescription: '',
    roadType: '',
    workplaceName: '',
    incidentType: '',
    
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    nomineeName: '',
    authorizedAmount: '',
    schemeId: ''
  });

  // Local state for files
  const [files, setFiles] = useState({
    deathCertificate: null,
    firCopy: null,
    aadhaarProof: null,
    accidentImage: null,
    vehicleImage: null
  });

  // Auto-fill from citizen profile details
  useEffect(() => {
    if (profile) {
      setFormData(prev => ({
        ...prev,
        claimantName: prev.claimantName || profile.name || '',
        phone: prev.phone || profile.phone || '',
        state: prev.state || profile.state || '',
        district: prev.district || profile.district || ''
      }));
    }
  }, [profile]);

  // Fetch schemes and pre-select if schemeId is in query string
  useEffect(() => {
    const loadSchemes = async () => {
      try {
        const res = await schemeService.getAllSchemes();
        if (res.success && res.schemes) {
          setSchemes(res.schemes);
          
          const params = new URLSearchParams(location.search);
          const qSchemeId = params.get('schemeId');
          if (qSchemeId) {
            const matched = res.schemes.find(s => s._id === qSchemeId);
            if (matched) {
              setFormData(prev => ({
                ...prev,
                schemeId: qSchemeId,
                authorizedAmount: matched.amount || '',
                accidentType: matched.accidentType || prev.accidentType
              }));
            }
          }
        }
      } catch (err) {
        console.error("Failed to load schemes list:", err);
      }
    };
    loadSchemes();
  }, [location.search]);

  const normalizeSchemeValue = (value = '') => `${value || ''}`.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

  const findBestSchemeMatch = (selectedState, selectedType) => {
    const targetState = normalizeSchemeValue(selectedState || profile?.state || '');
    const targetType = normalizeSchemeValue(selectedType || '');

    const scored = schemes
      .map((scheme) => {
        const schemeState = normalizeSchemeValue(scheme.state || '');
        const schemeType = normalizeSchemeValue(scheme.accidentType || '');
        const isUniversal = ['central', 'all india', 'all states', 'national highways', 'disaster affected areas'].includes(schemeState);
        const sameState = !!targetState && (schemeState === targetState || schemeState.includes(targetState) || targetState.includes(schemeState));
        const sameType = !!targetType && (schemeType === targetType || schemeType.includes(targetType) || targetType.includes(schemeType));
        let score = 0;
        if (isUniversal) score += 25;
        if (sameState) score += 40;
        if (sameType) score += 30;
        if (!targetState && isUniversal) score += 10;
        return { scheme, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored[0]?.scheme || null;
  };

  // Centralized config for accident type specific fields
  const accidentTypeConfig = {
    'Road Accident': {
      fields: [
        { name: 'vehicleNumber', label: 'VEHICLE NUMBER', placeholder: 'e.g. TS-09-EA-1234', type: 'text', required: false },
        { name: 'roadType', label: 'ROAD TYPE', placeholder: 'e.g. National Highway, State Highway', type: 'text', required: false }
      ],
      color: '#EFF6FF',
      borderColor: '#BFDBFE',
      labelColor: '#1E40AF'
    },
    'Railway Accident': {
      fields: [
        { name: 'trainNumber', label: 'TRAIN NUMBER', placeholder: 'e.g. 12622', type: 'text', required: true },
        { name: 'railwayZone', label: 'RAILWAY ZONE', placeholder: 'e.g. South Central Railway', type: 'text', required: true }
      ],
      color: '#F0FDF4',
      borderColor: '#BBF7D0',
      labelColor: '#166534'
    },
    'Bus Accident': {
      fields: [
        { name: 'busNumber', label: 'BUS NUMBER', placeholder: 'e.g. TS-09-1234', type: 'text', required: true },
        { name: 'busRoute', label: 'BUS ROUTE', placeholder: 'e.g. Hyderabad to Vijayawada', type: 'text', required: true }
      ],
      color: '#EFF6FF',
      borderColor: '#BFDBFE',
      labelColor: '#1E40AF'
    },
    'Natural Disaster': {
      fields: [
        { 
          name: 'disasterType', 
          label: 'DISASTER TYPE', 
          type: 'select', 
          required: true,
          options: ['Flood', 'Earthquake', 'Landslide', 'Cyclone', 'Lightning', 'Fire', 'Other']
        }
      ],
      color: '#FFF7ED',
      borderColor: '#FED7AA',
      labelColor: '#9A3412'
    },
    'Aeroplane Accident': {
      fields: [
        { name: 'flightNumber', label: 'FLIGHT NUMBER', placeholder: 'e.g. AI-123', type: 'text', required: true },
        { name: 'airline', label: 'AIRLINE', placeholder: 'e.g. Air India', type: 'text', required: true }
      ],
      color: '#F5F3FF',
      borderColor: '#DDD6FE',
      labelColor: '#5B21B6'
    },
    'Workplace / Industrial': {
      fields: [
        { name: 'workplaceName', label: 'WORKPLACE/INDUSTRY NAME', placeholder: 'e.g. ABC Industries Ltd', type: 'text', required: true },
        { name: 'incidentType', label: 'INCIDENT TYPE', placeholder: 'e.g. Machinery failure, Chemical spill', type: 'text', required: true }
      ],
      color: '#FEF2F2',
      borderColor: '#FECACA',
      labelColor: '#991B1B'
    },
    'Other': {
      fields: [
        { name: 'otherDescription', label: 'ACCIDENT DESCRIPTION', placeholder: 'Please describe the type of accident in detail...', type: 'textarea', required: true }
      ],
      color: '#F8FAFC',
      borderColor: '#E2E8F0',
      labelColor: '#374151',
      disableAutoMatch: true
    }
  };

  useEffect(() => {
    if (!schemes.length) return;

    const params = new URLSearchParams(location.search);
    if (params.get('schemeId')) return;

    // Skip auto-matching for "Other" accident type
    const config = accidentTypeConfig[formData.accidentType];
    if (config?.disableAutoMatch) {
      setFormData(prev => ({
        ...prev,
        schemeId: '',
        authorizedAmount: ''
      }));
      return;
    }

    const matchedScheme = findBestSchemeMatch(formData.state, formData.accidentType);
    if (matchedScheme) {
      setFormData(prev => ({
        ...prev,
        schemeId: matchedScheme._id,
        authorizedAmount: matchedScheme.amount || ''
      }));
    }
  }, [schemes, formData.state, formData.accidentType, location.search]);

  const handleFileChange = (field, file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert(`File size exceeds 5MB limit: ${file.name}`);
      return;
    }
    setFiles(prev => ({ ...prev, [field]: file }));
  };

  const handleTextChange = (field, value) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'state') {
        updated.district = ''; // Reset district if state changes
      }
      // Reset dynamic fields when accident type changes
      if (field === 'accidentType') {
        // Clear all dynamic fields
        updated.trainNumber = '';
        updated.railwayZone = '';
        updated.busNumber = '';
        updated.busRoute = '';
        updated.disasterType = '';
        updated.flightNumber = '';
        updated.airline = '';
        updated.otherDescription = '';
        updated.roadType = '';
        updated.workplaceName = '';
        updated.incidentType = '';
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Verification check for district and state
    if (!formData.state) {
      setError('Please select state of residence.');
      setStep(1);
      setLoading(false);
      return;
    }

    if (!formData.district) {
      setError('Please select district of residence.');
      setStep(1);
      setLoading(false);
      return;
    }

    if (!formData.schemeId) {
      setError('Please select a compensation scheme.');
      setStep(3);
      setLoading(false);
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });

    Object.keys(files).forEach(key => {
      if (files[key]) {
        data.append(key, files[key]);
      }
    });

    try {
      const result = await claimService.createClaim(data);
      if (result._id || result.success) {
        alert('Claim application submitted successfully.');
        navigate('/citizen/my-claims');
      } else {
        setError(result.message || 'Submission failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit claim application.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const eligibleSchemes = schemes.filter(s => {
    const targetState = normalizeSchemeValue(formData.state || profile?.state || '');
    const schemeState = normalizeSchemeValue(s.state || '');
    const isUniversal = ['central', 'all india', 'all states', 'national highways', 'disaster affected areas'].includes(schemeState);
    const matchesState = !targetState || isUniversal || schemeState === targetState || schemeState.includes(targetState) || targetState.includes(schemeState);
    return matchesState;
  });

  const districtsList = getDistrictsForState(formData.state);

  const steps = [
    { num: 1, label: "Claimant Info", icon: User },
    { num: 2, label: "Deceased Info", icon: HeartPulse },
    { num: 3, label: "Accident Details", icon: AlertTriangle },
    { num: 4, label: "Bank Details", icon: Landmark },
    { num: 5, label: "Document Vault", icon: Upload }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Title Header */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#E8F0FE', color: '#1A73E8', padding: '4px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700' }}>
            <Database size={12} /> SECURE RELIEF DOSSIER NODE
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', marginTop: '8px' }}>Apply for ex-gratia compensation</h2>
          <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>
            Fill the claim dossier fields. Documents are encrypted securely for official audit review.
          </p>
        </div>

        {/* Step indicators */}
        <div style={{ display: 'flex', gap: '8px', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '8px 12px', borderRadius: '100px' }}>
          {steps.map((s) => (
            <div key={s.num} style={{ 
              display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '100px', fontSize: '11px', fontWeight: '700',
              background: step === s.num ? '#0B3D91' : step > s.num ? '#E6F4EA' : 'transparent',
              color: step === s.num ? 'white' : step > s.num ? '#16A34A' : '#9CA3AF'
            }}>
              <span>{s.num}</span>
              {step === s.num && <span>{s.label}</span>}
              {step > s.num && <FileCheck size={12} />}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={step === 5 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <AnimatePresence mode="wait">
          
          {/* Step 1: Claimant Info */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '32px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={16} color="#0B3D91" /> Claimant Legal Particulars
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>CLAIMANT LEGAL NAME *</label>
                  <input
                    placeholder="e.g. SHANTI DEVI"
                    value={formData.claimantName}
                    onChange={e => handleTextChange('claimantName', e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>RELATION TO DECEASED *</label>
                  <select
                    value={formData.relation}
                    onChange={e => handleTextChange('relation', e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', cursor: 'pointer' }}
                  >
                    <option value="Spouse">Spouse</option>
                    <option value="Brother">Brother</option>
                    <option value="Sister">Sister</option>
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                    <option value="Child">Child</option>
                    <option value="Parent">Parent</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Legal Heir">Other Legal Heir</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>CONTACT PHONE *</label>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={e => handleTextChange('phone', e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>RESIDENTIAL ADDRESS *</label>
                  <input
                    placeholder="House No, Street, Colony..."
                    value={formData.address}
                    onChange={e => handleTextChange('address', e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>STATE OF RESIDENCE *</label>
                  <select
                    value={formData.state}
                    onChange={e => handleTextChange('state', e.target.value)}
                    required
                    style={{ width: '100%', padding: '11px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', cursor: 'pointer' }}
                  >
                    <option value="">Select State</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="West Bengal">West Bengal</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>DISTRICT *</label>
                  <select
                    value={formData.district}
                    onChange={e => handleTextChange('district', e.target.value)}
                    required
                    disabled={!formData.state}
                    style={{ width: '100%', padding: '11px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', cursor: 'pointer' }}
                  >
                    <option value="">Select District</option>
                    {districtsList.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Deceased Info */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '32px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HeartPulse size={16} color="#DC2626" /> Deceased Person Details
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>DECEASED VICTIM NAME *</label>
                  <input
                    placeholder="e.g. RAMESH KUMAR"
                    value={formData.deceasedName}
                    onChange={e => handleTextChange('deceasedName', e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>DATE OF DEATH *</label>
                  <input
                    type="date"
                    value={formData.dateOfDeath}
                    onChange={e => handleTextChange('dateOfDeath', e.target.value)}
                    required
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>DEATH CERTIFICATE NUMBER *</label>
                  <input
                    placeholder="e.g. D-2026-12345"
                    value={formData.deathCertificateNumber}
                    onChange={e => handleTextChange('deathCertificateNumber', e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Accident Details */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '32px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={16} color="#EA580C" /> Accident &amp; Incident Particulars
              </h3>

              {/* Row 1: Accident Type + Date Time */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>ACCIDENT TYPE *</label>
                  <select
                    value={formData.accidentType}
                    onChange={e => handleTextChange('accidentType', e.target.value)}
                    required
                    style={{ width: '100%', padding: '11px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', cursor: 'pointer' }}
                  >
                    <option value="Road Accident">Road Accident</option>
                    <option value="Railway Accident">Train Accident</option>
                    <option value="Bus Accident">Bus Accident</option>
                    <option value="Natural Disaster">Disaster Accident</option>
                    <option value="Aeroplane Accident">Aeroplane Accident</option>
                    <option value="Workplace / Industrial">Workplace / Industrial</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>DATE &amp; TIME OF ACCIDENT *</label>
                  <input
                    type="datetime-local"
                    value={formData.accidentDateTime}
                    onChange={e => handleTextChange('accidentDateTime', e.target.value)}
                    required
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Row 2: Auto-Selected Scheme + Compensation Amount */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>AUTO-SELECTED EX-GRATIA SCHEME</label>
                  <input
                    type="text"
                    readOnly
                    value={
                      schemes.find(s => s._id === formData.schemeId)
                        ? `${schemes.find(s => s._id === formData.schemeId).title || schemes.find(s => s._id === formData.schemeId).schemeName} (${schemes.find(s => s._id === formData.schemeId).state})`
                        : 'No scheme matched — check your state & accident type'
                    }
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#1E3A8A', fontWeight: '600', outline: 'none', background: '#F8FAFC', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                  <div style={{ fontSize: '11px', color: '#16A34A', marginTop: '6px', fontWeight: '600' }}>
                    ✓ Automatically matched to your state and accident type.
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>SCHEME COMPENSATION AMOUNT (INR)</label>
                  <input
                    type="text"
                    readOnly
                    value={formData.authorizedAmount ? `₹${Number(formData.authorizedAmount).toLocaleString('en-IN')}` : '₹0 — Select state & accident type first'}
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#16A34A', fontWeight: '800', outline: 'none', background: '#F8FAFC', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                  <span style={{ display: 'block', fontSize: '10px', color: '#16A34A', fontWeight: '700', marginTop: '4px' }}>
                    ✓ Auto-populated from the matched statutory scheme payout.
                  </span>
                </div>
              </div>

              {/* Row 3: Accident Location + Vehicle Number */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>ACCIDENT LOCATION SPOT *</label>
                  <input
                    placeholder="e.g. NH-44, near Junction"
                    value={formData.accidentLocation}
                    onChange={e => handleTextChange('accidentLocation', e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>VEHICLE NUMBER (OPTIONAL)</label>
                  <input
                    placeholder="e.g. TS-09-EA-1234"
                    value={formData.vehicleNumber}
                    onChange={e => handleTextChange('vehicleNumber', e.target.value)}
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Row 4: Police FIR Code (single field, full width) */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>POLICE STATION FIR CODE *</label>
                <input
                  placeholder="e.g. FIR-452/2026"
                  value={formData.policeFirNumber}
                  onChange={e => handleTextChange('policeFirNumber', e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                />
              </div>

              {/* Dynamic fields based on accident type - centralized config */}
              {accidentTypeConfig[formData.accidentType] && (
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: accidentTypeConfig[formData.accidentType].fields.length > 1 ? '1fr 1fr' : '1fr', 
                  gap: '20px', 
                  padding: '20px', 
                  background: accidentTypeConfig[formData.accidentType].color, 
                  border: `1px solid ${accidentTypeConfig[formData.accidentType].borderColor}`, 
                  borderRadius: '12px' 
                }}>
                  {accidentTypeConfig[formData.accidentType].fields.map((field) => (
                    <div key={field.name}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: accidentTypeConfig[formData.accidentType].labelColor, marginBottom: '6px', letterSpacing: '0.04em' }}>
                        {field.label} {field.required && '*'}
                      </label>
                      {field.type === 'select' ? (
                        <select
                          value={formData[field.name]}
                          onChange={e => handleTextChange(field.name, e.target.value)}
                          required={field.required}
                          style={{ width: '100%', padding: '11px 14px', border: `1px solid ${accidentTypeConfig[formData.accidentType].borderColor}`, borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', cursor: 'pointer' }}
                        >
                          <option value="">Select {field.label}</option>
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ? (
                        <textarea
                          placeholder={field.placeholder}
                          value={formData[field.name]}
                          onChange={e => handleTextChange(field.name, e.target.value)}
                          required={field.required}
                          rows={3}
                          style={{ width: '100%', padding: '12px 14px', border: `1px solid ${accidentTypeConfig[formData.accidentType].borderColor}`, borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', resize: 'vertical' }}
                        />
                      ) : (
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[field.name]}
                          onChange={e => handleTextChange(field.name, e.target.value)}
                          required={field.required}
                          style={{ width: '100%', padding: '12px 14px', border: `1px solid ${accidentTypeConfig[formData.accidentType].borderColor}`, borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', background: 'white' }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

            </motion.div>
          )}


          {/* Step 4: Bank Details */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              style={{ 
                background: 'white', 
                border: `1px solid ${colors.neutral[200]}`, 
                borderRadius: borderRadius.xl, 
                padding: spacing[8], 
                boxShadow: shadows.sm, 
                display: 'flex', 
                flexDirection: 'column', 
                gap: spacing[6] 
              }}
            >
              <h3 style={{ 
                fontSize: typography.fontSize.lg, 
                fontWeight: typography.fontWeight.extrabold, 
                color: colors.neutral[900], 
                borderBottom: `1px solid ${colors.neutral[100]}`, 
                paddingBottom: spacing[3], 
                display: 'flex', 
                alignItems: 'center', 
                gap: spacing[2] 
              }}>
                <Landmark size={16} color={colors.success[600]} /> Nominee Bank Account
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing[5] }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: typography.fontSize.xs, 
                    fontWeight: typography.fontWeight.bold, 
                    color: colors.neutral[700], 
                    marginBottom: spacing[1], 
                    letterSpacing: '0.04em' 
                  }}>NOMINEE ACCOUNT HOLDER *</label>
                  <input
                    placeholder="As in bank passbook"
                    value={formData.nomineeName}
                    onChange={e => handleTextChange('nomineeName', e.target.value)}
                    required
                    style={{ 
                      width: '100%', 
                      padding: `${spacing[3]} ${spacing[3]}`, 
                      border: `1px solid ${colors.neutral[200]}`, 
                      borderRadius: borderRadius.lg, 
                      fontSize: typography.fontSize.sm, 
                      color: colors.neutral[900], 
                      outline: 'none', 
                      fontFamily: 'inherit', 
                      boxSizing: 'border-box',
                      transition: `border-color ${transitions.fast}, box-shadow ${transitions.fast}`
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = colors.primary[500];
                      e.target.style.boxShadow = `0 0 0 3px ${colors.primary[500]}20`;
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = colors.neutral[200];
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: typography.fontSize.xs, 
                    fontWeight: typography.fontWeight.bold, 
                    color: colors.neutral[700], 
                    marginBottom: spacing[1], 
                    letterSpacing: '0.04em' 
                  }}>NOMINEE BANK NAME *</label>
                  <input
                    placeholder="e.g. State Bank of India"
                    value={formData.bankName}
                    onChange={e => handleTextChange('bankName', e.target.value)}
                    required
                    style={{ 
                      width: '100%', 
                      padding: `${spacing[3]} ${spacing[3]}`, 
                      border: `1px solid ${colors.neutral[200]}`, 
                      borderRadius: borderRadius.lg, 
                      fontSize: typography.fontSize.sm, 
                      color: colors.neutral[900], 
                      outline: 'none', 
                      fontFamily: 'inherit', 
                      boxSizing: 'border-box',
                      transition: `border-color ${transitions.fast}, box-shadow ${transitions.fast}`
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = colors.primary[500];
                      e.target.style.boxShadow = `0 0 0 3px ${colors.primary[500]}20`;
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = colors.neutral[200];
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing[5] }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: typography.fontSize.xs, 
                    fontWeight: typography.fontWeight.bold, 
                    color: colors.neutral[700], 
                    marginBottom: spacing[1], 
                    letterSpacing: '0.04em' 
                  }}>BANK ACCOUNT NUMBER *</label>
                  <input
                    placeholder="Enter full account number"
                    value={formData.accountNumber}
                    onChange={e => handleTextChange('accountNumber', e.target.value)}
                    required
                    style={{ 
                      width: '100%', 
                      padding: `${spacing[3]} ${spacing[3]}`, 
                      border: `1px solid ${colors.neutral[200]}`, 
                      borderRadius: borderRadius.lg, 
                      fontSize: typography.fontSize.sm, 
                      color: colors.neutral[900], 
                      outline: 'none', 
                      fontFamily: 'inherit', 
                      boxSizing: 'border-box',
                      transition: `border-color ${transitions.fast}, box-shadow ${transitions.fast}`
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = colors.primary[500];
                      e.target.style.boxShadow = `0 0 0 3px ${colors.primary[500]}20`;
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = colors.neutral[200];
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontSize: typography.fontSize.xs, 
                    fontWeight: typography.fontWeight.bold, 
                    color: colors.neutral[700], 
                    marginBottom: spacing[1], 
                    letterSpacing: '0.04em' 
                  }}>IFSC CODE *</label>
                  <input
                    placeholder="e.g. SBIN0012345"
                    value={formData.ifscCode}
                    onChange={e => handleTextChange('ifscCode', e.target.value)}
                    required
                    style={{ 
                      width: '100%', 
                      padding: `${spacing[3]} ${spacing[3]}`, 
                      border: `1px solid ${colors.neutral[200]}`, 
                      borderRadius: borderRadius.lg, 
                      fontSize: typography.fontSize.sm, 
                      color: colors.neutral[900], 
                      outline: 'none', 
                      fontFamily: 'inherit', 
                      boxSizing: 'border-box',
                      transition: `border-color ${transitions.fast}, box-shadow ${transitions.fast}`
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = colors.primary[500];
                      e.target.style.boxShadow = `0 0 0 3px ${colors.primary[500]}20`;
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = colors.neutral[200];
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5: Document Vault */}
          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              style={{ 
                background: 'white', 
                border: `1px solid ${colors.neutral[200]}`, 
                borderRadius: borderRadius.xl, 
                padding: spacing[8], 
                boxShadow: shadows.sm, 
                display: 'flex', 
                flexDirection: 'column', 
                gap: spacing[6] 
              }}
            >
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: spacing[2], 
                borderBottom: `1px solid ${colors.neutral[100]}`, 
                paddingBottom: spacing[3] 
              }}>
                <Upload size={18} color={colors.success[600]} />
                <div>
                  <h3 style={{ 
                    fontSize: typography.fontSize.lg, 
                    fontWeight: typography.fontWeight.extrabold, 
                    color: colors.neutral[900] 
                  }}>Upload Claim Dossier Files</h3>
                  <p style={{ 
                    fontSize: typography.fontSize.xs, 
                    color: colors.neutral[600], 
                    marginTop: spacing[0] 
                  }}>Select documents to upload (max 5MB per file)</p>
                </div>
              </div>

              {error && (
                <ErrorState 
                  type="error"
                  title="Upload Error"
                  message={error}
                  onRetry={() => setError('')}
                />
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing[5] }}>
                {[
                  { field: "deathCertificate", label: "Death Certificate (Mandatory)", required: true },
                  { field: "firCopy", label: "Police FIR Copy (Mandatory)", required: true },
                  { field: "aadhaarProof", label: "Aadhaar Card Proof (Mandatory)", required: true },
                  { field: "accidentImage", label: "Accident Spot Photo (Optional)", required: false },
                  { field: "vehicleImage", label: "Vehicle Damaged Photo (Optional)", required: false }
                ].map(doc => (
                  <div key={doc.field} style={{ 
                    padding: spacing[5], 
                    border: `1px dashed ${colors.neutral[300]}`, 
                    borderRadius: borderRadius.xl, 
                    background: colors.neutral[50], 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: spacing[3] 
                  }}>
                    <label style={{ 
                      fontSize: typography.fontSize.xs, 
                      fontWeight: typography.fontWeight.bold, 
                      color: colors.neutral[700], 
                      textTransform: 'uppercase' 
                    }}>
                      {doc.label} {doc.required && <span style={{ color: colors.error[600] }}>*</span>}
                    </label>
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      gap: spacing[2], 
                      padding: `${spacing[4]} 0`, 
                      border: `1px solid ${colors.neutral[200]}`, 
                      borderRadius: borderRadius.lg, 
                      background: 'white' 
                    }}>
                      <Upload size={20} color={colors.neutral[400]} />
                      <input 
                        type="file" 
                        accept="application/pdf,image/png,image/jpeg,image/jpg"
                        onChange={(e) => handleFileChange(doc.field, e.target.files[0])}
                        required={doc.required && !files[doc.field]}
                        style={{ 
                          fontSize: typography.fontSize.xs, 
                          fontWeight: typography.fontWeight.semibold, 
                          color: colors.neutral[600], 
                          maxWidth: '200px' 
                        }}
                      />
                      {files[doc.field] && (
                        <div style={{ 
                          fontSize: typography.fontSize.xs, 
                          fontWeight: typography.fontWeight.bold, 
                          color: colors.success[700], 
                          background: colors.success[100], 
                          padding: `${spacing[0]} ${spacing[2]}`, 
                          borderRadius: borderRadius.full, 
                          border: `1px solid ${colors.success[300]}`, 
                          marginTop: spacing[1] 
                        }}>
                          Loaded: {files[doc.field].name.slice(0, 16)}...
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Footer Navigation buttons */}
        <div style={{ 
          background: 'white', 
          border: `1px solid ${colors.neutral[200]}`, 
          borderRadius: borderRadius.xl, 
          padding: `${spacing[5]} ${spacing[6]}`, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          boxShadow: shadows.sm 
        }}>
          {step > 1 ? (
            <button type="button" onClick={prevStep}
              style={{ 
                padding: `${spacing[2]} ${spacing[6]}`, 
                border: `1px solid ${colors.neutral[300]}`, 
                background: 'white', 
                color: colors.neutral[700], 
                borderRadius: borderRadius.lg, 
                fontSize: typography.fontSize.sm, 
                fontWeight: typography.fontWeight.bold, 
                cursor: 'pointer',
                transition: `all ${transitions.base}`,
                fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.neutral[50];
                e.currentTarget.style.borderColor = colors.neutral[400];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.borderColor = colors.neutral[300];
              }}
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button type="submit"
              style={{ 
                padding: `${spacing[2]} ${spacing[6]}`, 
                background: colors.primary[700], 
                color: 'white', 
                border: 'none', 
                borderRadius: borderRadius.lg, 
                fontSize: typography.fontSize.sm, 
                fontWeight: typography.fontWeight.bold, 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                gap: spacing[1],
                transition: `all ${transitions.base}`,
                boxShadow: shadows.md,
                fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = shadows.lg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = shadows.md;
              }}
            >
              Next Step <ChevronRight size={14} />
            </button>
          ) : (
            <button type="submit" disabled={loading}
              style={{ 
                padding: `${spacing[3]} ${spacing[8]}`, 
                background: colors.success[600], 
                color: 'white', 
                border: 'none', 
                borderRadius: borderRadius.lg, 
                fontSize: typography.fontSize.base, 
                fontWeight: typography.fontWeight.extrabold, 
                cursor: loading ? 'not-allowed' : 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                gap: spacing[2], 
                opacity: loading ? 0.6 : 1,
                transition: `all ${transitions.base}`,
                boxShadow: loading ? 'none' : shadows.lg,
                fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'scale(1.02)';
                  e.currentTarget.style.boxShadow = shadows.xl;
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = shadows.lg;
                }
              }}
            >
              {loading ? 'Submitting claim dossier...' : 'Submit Claim Dossier'}
            </button>
          )}
        </div>

      </form>
    </div>
  );
};

export default SubmitClaim;
