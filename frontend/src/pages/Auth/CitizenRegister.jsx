import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, CreditCard, MapPin, Building, UserPlus } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { getDistrictsForState } from '../../utils/districts';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
];

const inputStyle = {
  width: '100%',
  padding: '13px 14px 13px 40px',
  border: '1.5px solid #E2E8F0',
  borderRadius: '10px',
  fontSize: '13px',
  color: '#0F172A',
  outline: 'none',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
  background: '#FAFBFC',
  transition: 'border-color 0.2s, box-shadow 0.2s'
};

const focusStyle = {
  onFocus: e => { e.target.style.borderColor = '#1A73E8'; e.target.style.boxShadow = '0 0 0 3px rgba(26,115,232,0.12)'; e.target.style.background = 'white'; },
  onBlur: e => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; e.target.style.background = '#FAFBFC'; }
};

const CitizenRegister = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', aadhaar: '', state: '', district: ''
  });
  const [error, setError] = useState('');
  const { registerCitizen, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const fromRedirect = location.state?.from || '/citizen/my-claims';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'state') updated.district = '';
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.aadhaar.replace(/\s/g, '').length !== 12) {
      setError('Aadhaar number must be exactly 12 digits.');
      return;
    }
    if (!formData.state) { setError('State is required.'); return; }
    if (!formData.district) { setError('District is required.'); return; }
    const result = await registerCitizen(formData.email, formData.password, formData);
    if (result.success) {
      navigate(fromRedirect, { replace: true });
    } else {
      setError(result.message || 'Registration failed.');
    }
  };

  const currentDistricts = getDistrictsForState(formData.state);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', fontFamily: "'Inter', sans-serif", background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: '660px' }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: '56px', height: '56px', background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 8px 24px rgba(11,61,145,0.3)' }}>
            <UserPlus size={26} color="white" />
          </div>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#1A73E8', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>CITIZEN REGISTRATION</div>
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0F172A', marginBottom: '8px', letterSpacing: '-0.02em' }}>Create Your Account</h1>
          <p style={{ fontSize: '13px', color: '#6B7280' }}>Register to file ex-gratia compensation applications securely</p>
        </div>

        {/* Card */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '36px', border: '1px solid #E2E8F0', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
          {error && (
            <div style={{ padding: '12px 16px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '10px', fontSize: '13px', color: '#DC2626', fontWeight: '600', marginBottom: '24px', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="reg-grid">
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '7px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Legal Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <User size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input name="name" value={formData.name} onChange={handleChange} placeholder="As in Aadhaar card" required style={inputStyle} {...focusStyle} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '7px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Mobile Number *</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input name="phone" placeholder="10-digit mobile" value={formData.phone} onChange={handleChange} required style={inputStyle} {...focusStyle} />
                </div>
              </div>
            </div>

            <div className="reg-grid">
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '7px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Email Address *</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input name="email" type="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} required style={inputStyle} {...focusStyle} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '7px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Password *</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input name="password" type="password" placeholder="Minimum 6 characters" value={formData.password} onChange={handleChange} required style={inputStyle} {...focusStyle} />
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '7px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Aadhaar Card Number *</label>
              <div style={{ position: 'relative' }}>
                <CreditCard size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input name="aadhaar" placeholder="12-digit Aadhaar number" value={formData.aadhaar} onChange={handleChange} required style={inputStyle} {...focusStyle} />
              </div>
            </div>

            <div className="reg-grid">
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '7px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>State of Residence *</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <select name="state" value={formData.state} onChange={handleChange} required style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none' }} {...focusStyle}>
                    <option value="">Select Your State</option>
                    {INDIAN_STATES.map(st => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '7px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>District *</label>
                <div style={{ position: 'relative' }}>
                  <Building size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <select name="district" value={formData.district} onChange={handleChange} required disabled={!formData.state} style={{ ...inputStyle, cursor: formData.state ? 'pointer' : 'not-allowed', appearance: 'none', WebkitAppearance: 'none', opacity: formData.state ? 1 : 0.6 }} {...focusStyle}>
                    <option value="">Select District</option>
                    {currentDistricts.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{ width: '100%', padding: '14px', background: isLoading ? '#94A3B8' : 'linear-gradient(135deg, #0B3D91, #1A73E8)', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: isLoading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: isLoading ? 'none' : '0 4px 14px rgba(11,61,145,0.35)', fontFamily: 'inherit', marginTop: '4px' }}
            >
              <UserPlus size={16} /> {isLoading ? 'Creating Account...' : 'Create Secure Account'}
            </button>
          </form>
        </div>

        <p style={{ marginTop: '24px', textAlign: 'center', fontSize: '13px', color: '#6B7280' }}>
          Already registered?{' '}
          <Link to="/login" style={{ fontWeight: '700', color: '#0B3D91', textDecoration: 'none' }}>Sign In →</Link>
        </p>

        <style>{`
          .reg-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
          @media (max-width: 580px) {
            .reg-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          }
        `}</style>
      </motion.div>
    </div>
  );
};

export default CitizenRegister;
