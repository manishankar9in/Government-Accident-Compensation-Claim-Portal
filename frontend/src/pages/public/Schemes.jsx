import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, Briefcase, MapPin, ArrowRight, ChevronRight,
  Loader, AlertCircle, Car, Train, Zap, AlertTriangle, Shield, IndianRupee
} from 'lucide-react';
import { schemeService } from '../../services/schemeService';
import useAuth from '../../hooks/useAuth';

// Default fallback schemes with money amounts - Comprehensive state coverage
const defaultSchemes = [
  {
    _id: 'd1',
    title: 'Andhra Pradesh State Road Transport Accident Scheme',
    description: 'Ex-gratia compensation for passengers injured or killed in APSRTC bus accidents. Covers death and permanent disability.',
    state: 'Andhra Pradesh',
    accidentType: 'Road Accident',
    eligibilityDescription: 'Legal heirs of passengers traveling in APSRTC buses.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd2',
    title: 'Telangana TSRTC Bus Accident Relief Fund',
    description: 'Compensation for victims of TSRTC bus accidents across Telangana state routes.',
    state: 'Telangana',
    accidentType: 'Road Accident',
    eligibilityDescription: 'Passengers with valid tickets in TSRTC buses.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd3',
    title: 'Maharashtra MSRTC Accident Compensation Scheme',
    description: 'State government relief for MSRTC bus accident victims including ST bus passengers.',
    state: 'Maharashtra',
    accidentType: 'Road Accident',
    eligibilityDescription: 'Legal heirs of MSRTC bus passengers.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd4',
    title: 'Karnataka KSRTC Bus Accident Relief',
    description: 'Compensation for KSRTC bus accident victims across Karnataka state routes.',
    state: 'Karnataka',
    accidentType: 'Road Accident',
    eligibilityDescription: 'KSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd5',
    title: 'Tamil Nadu State Transport Accident Scheme',
    description: 'Ex-gratia for TNSTC bus accident victims across Tamil Nadu.',
    state: 'Tamil Nadu',
    accidentType: 'Road Accident',
    eligibilityDescription: 'Passengers of Tamil Nadu State Transport Corporation.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd6',
    title: 'Kerala KSRTC Accident Relief Fund',
    description: 'Compensation for KSRTC bus accident victims in Kerala state.',
    state: 'Kerala',
    accidentType: 'Road Accident',
    eligibilityDescription: 'KSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd7',
    title: 'Railway Passenger Accident Relief Fund',
    description: 'Direct payout to victims of train derailments, collisions, and unmanned level crossing accidents across Indian Railways zones.',
    state: 'All India',
    accidentType: 'Railway Accident',
    eligibilityDescription: 'Passengers with valid train tickets or platform passes.',
    amount: 800000,
    posterUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd8',
    title: 'NHAI National Highway Solatium Fund',
    description: 'Compensation under Motor Vehicles Act for hit-and-run fatalities and accidents on National Highways managed by NHAI.',
    state: 'National Highways',
    accidentType: 'Road Accident',
    eligibilityDescription: 'Families of victims affected on NHAI-maintained NH roads.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1588614959060-4d144f28b207?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd9',
    title: 'Delhi Transport Accident Relief Scheme',
    description: 'Compensation for DTC bus accident victims in Delhi NCR region.',
    state: 'Delhi',
    accidentType: 'Road Accident',
    eligibilityDescription: 'DTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd10',
    title: 'Uttar Pradesh State Road Accident Scheme',
    description: 'UPSRTC bus accident compensation for passengers across UP state.',
    state: 'Uttar Pradesh',
    accidentType: 'Road Accident',
    eligibilityDescription: 'UPSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd11',
    title: 'West Bengal State Transport Accident Fund',
    description: 'Compensation for WBTC bus accident victims across West Bengal.',
    state: 'West Bengal',
    accidentType: 'Road Accident',
    eligibilityDescription: 'WBTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd12',
    title: 'Gujarat State Road Accident Relief',
    description: 'GSRTC bus accident compensation for passengers across Gujarat.',
    state: 'Gujarat',
    accidentType: 'Road Accident',
    eligibilityDescription: 'GSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd13',
    title: 'Rajasthan RSRTC Accident Compensation',
    description: 'Compensation for RSRTC bus accident victims across Rajasthan.',
    state: 'Rajasthan',
    accidentType: 'Road Accident',
    eligibilityDescription: 'RSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd14',
    title: 'Punjab Roadways Accident Relief',
    description: 'Punbus and Punjab Roadways accident compensation scheme.',
    state: 'Punjab',
    accidentType: 'Road Accident',
    eligibilityDescription: 'Punjab Roadways bus passengers.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd15',
    title: 'Haryana Roadways Accident Scheme',
    description: 'Compensation for Haryana Roadways bus accident victims.',
    state: 'Haryana',
    accidentType: 'Road Accident',
    eligibilityDescription: 'Haryana Roadways bus passengers.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd16',
    title: 'Bihar State Transport Accident Fund',
    description: 'BSRTC bus accident compensation for passengers across Bihar.',
    state: 'Bihar',
    accidentType: 'Road Accident',
    eligibilityDescription: 'BSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd17',
    title: 'Workplace Accident Ex-Gratia Scheme',
    description: 'Government relief for workers killed or permanently disabled in industrial or construction accidents not covered under ESIC.',
    state: 'All States',
    accidentType: 'Workplace / Industrial',
    eligibilityDescription: 'Workers in unorganized sectors without formal insurance coverage.',
    amount: 150000,
    posterUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd18',
    title: 'Natural Disaster Accident Relief Fund',
    description: 'Compensation for victims of accidents caused by natural disasters — floods, earthquakes, lightning — on public property.',
    state: 'Disaster Affected Areas',
    accidentType: 'Natural Disaster',
    eligibilityDescription: 'Citizens affected in officially notified disaster zones.',
    amount: 400000,
    posterUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd19',
    title: 'Madhya Pradesh State Road Accident Scheme',
    description: 'Compensation for MPSRTC bus accident victims across MP.',
    state: 'Madhya Pradesh',
    accidentType: 'Road Accident',
    eligibilityDescription: 'MPSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd20',
    title: 'Odisha State Transport Accident Fund',
    description: 'OSRTC bus accident compensation for passengers across Odisha.',
    state: 'Odisha',
    accidentType: 'Road Accident',
    eligibilityDescription: 'OSRTC bus passengers with valid tickets.',
    amount: 200000,
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
];

const TYPE_CONFIG = {
  'Road Accident':        { icon: Car,           color: '#1A73E8', bg: '#EFF6FF' },
  'Railway Accident':     { icon: Train,          color: '#16A34A', bg: '#F0FDF4' },
  'Workplace / Industrial':{ icon: Zap,           color: '#EA580C', bg: '#FFF7ED' },
  'Natural Disaster':     { icon: AlertTriangle,  color: '#7C3AED', bg: '#F5F3FF' },
  'Road Transport':       { icon: Car,            color: '#1A73E8', bg: '#EFF6FF' },
  'Railways':             { icon: Train,          color: '#16A34A', bg: '#F0FDF4' },
  'Workplace':            { icon: Zap,            color: '#EA580C', bg: '#FFF7ED' },
  'General':              { icon: Shield,         color: '#6B7280', bg: '#F8FAFC' },
};

const getTypeConfig = (type) => TYPE_CONFIG[type] || { icon: Briefcase, color: '#6B7280', bg: '#F8FAFC' };

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedState, setSelectedState] = useState('All');
  const [error, setError] = useState('');
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await schemeService.getAllSchemes();
        const fetched = res.schemes || [];
        setSchemes(fetched.length > 0 ? fetched : defaultSchemes);
      } catch (e) {
        setError('Could not connect to server. Showing sample schemes.');
        setSchemes(defaultSchemes);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleApply = (scheme) => {
    if (!isLoggedIn) {
      // Redirect to login page and forward back to claim page with schemeId prefilled after successful login
      navigate('/login', { state: { from: `/citizen/submit-claim?schemeId=${scheme._id}` } });
    } else {
      navigate(`/citizen/submit-claim?schemeId=${scheme._id}`);
    }
  };

  const accidentTypes = ['All', ...new Set(schemes.map(s => s.accidentType || '').filter(Boolean))];
  const states = [
    'All',
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
    'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
  ];

  const filtered = schemes.filter(s => {
    const name = (s.title || s.schemeName || '').toLowerCase();
    const desc = (s.description || '').toLowerCase();
    const type = s.accidentType || '';
    const state = s.state || '';
    
    const matchesSearch = !search || name.includes(search.toLowerCase()) || desc.includes(search.toLowerCase());
    const matchesType = selectedType === 'All' || type === selectedType || type.includes(selectedType);
    
    let matchesState = false;
    if (selectedState === 'All') {
      matchesState = true;
    } else {
      const stateLower = state.toLowerCase();
      const selStateLower = selectedState.toLowerCase();
      
      matchesState = 
        stateLower === selStateLower ||
        stateLower === 'central' ||
        stateLower === 'all india' ||
        stateLower === 'all states' ||
        stateLower === 'national highways' ||
        stateLower === 'disaster affected areas' ||
        stateLower.includes(selStateLower);
    }
    
    return matchesSearch && matchesType && matchesState;
  });

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", minHeight: '100vh', background: '#F8FAFC' }}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <div style={{ background: 'linear-gradient(135deg, #0B3D91 0%, #1A73E8 100%)', padding: '48px 0 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '12px', fontWeight: '500' }}>Home</Link>
            <ChevronRight size={12} color="rgba(255,255,255,0.4)" />
            <span style={{ color: 'white', fontSize: '12px', fontWeight: '600' }}>Government Schemes</span>
          </div>
          <h1 style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: '800', color: 'white', marginBottom: '8px', lineHeight: 1.2 }}>
            Government Accident Compensation Schemes
          </h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)', maxWidth: '520px', lineHeight: 1.6 }}>
            Browse active ex-gratia compensation schemes. Filter by state and accident type. Select a scheme to begin application.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 1.5rem 80px' }}>

        {/* ── Filters ──────────────────────────────────────── */}
        <div style={{
          background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px',
          padding: '18px 20px', marginBottom: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
        }}>
          {/* Search row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
              <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                placeholder="Search scheme name or description..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ width: '100%', padding: '10px 12px 10px 34px', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
              />
            </div>
            <select
              value={selectedState}
              onChange={e => setSelectedState(e.target.value)}
              style={{ padding: '10px 14px', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}
            >
              {states.map(s => <option key={s} value={s}>{s === 'All' ? 'All States' : s}</option>)}
            </select>
          </div>

          {/* Type filter pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {accidentTypes.map(t => {
              const cfg = getTypeConfig(t);
              const active = selectedType === t;
              return (
                <button key={t} onClick={() => setSelectedType(t)}
                  style={{
                    padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: '700',
                    cursor: 'pointer', border: `1.5px solid ${active ? cfg.color : '#E2E8F0'}`,
                    background: active ? cfg.color : 'white',
                    color: active ? 'white' : '#6B7280',
                    transition: 'all 0.15s ease',
                    display: 'flex', alignItems: 'center', gap: '5px'
                  }}
                >
                  {t !== 'All' && (() => { const Icon = cfg.icon; return <Icon size={11} />; })()}
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Error banner */}
        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 18px', background: '#FFF7ED', border: '1px solid #FDBA74', borderRadius: '10px', marginBottom: '20px', fontSize: '13px', color: '#92400E', fontWeight: '600' }}>
            <AlertCircle size={15} color="#EA580C" /> {error}
          </div>
        )}

        {/* Count */}
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#6B7280' }}>
            Showing <strong style={{ color: '#0F172A' }}>{filtered.length}</strong> of {schemes.length} schemes
          </span>
        </div>

        {/* ── Grid ─────────────────────────────────────────── */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} style={{ height: '360px', borderRadius: '16px', background: 'linear-gradient(90deg, #F1F3F4 25%, #E8EAED 50%, #F1F3F4 75%)', backgroundSize: '200% 100%' }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
            <Briefcase size={48} color="#CBD5E1" style={{ marginBottom: '16px' }} />
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#475569', marginBottom: '8px' }}>No Schemes Found</h3>
            <p style={{ fontSize: '13px', color: '#94A3B8' }}>Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {filtered.map((scheme, i) => {
              const cfg = getTypeConfig(scheme.accidentType);
              const TypeIcon = cfg.icon;
              const typeColor = cfg.color;
              const typeBg = cfg.bg;
              const schemeImage = scheme.posterUrl || scheme.imageUrl;

              return (
                <motion.div
                  key={scheme._id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.04, 0.3) }}
                  style={{
                    background: 'white', border: '1px solid #E2E8F0',
                    borderRadius: '16px', overflow: 'hidden',
                    display: 'flex', flexDirection: 'column',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; }}
                >
                  {/* Coloured top accent */}
                  <div style={{ height: '5px', background: `linear-gradient(90deg, ${typeColor}, ${typeColor}88)` }} />

                  {/* Scheme poster image - Showed by big (height 200px) */}
                  {schemeImage && (
                    <div style={{ width: '100%', height: '180px', overflow: 'hidden', position: 'relative', background: '#E2E8F0' }}>
                      <img
                        src={schemeImage}
                        alt={scheme.title || scheme.schemeName}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => { e.target.style.display = 'none'; }}
                      />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.4) 100%)' }} />
                    </div>
                  )}

                  <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Type + State row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: typeBg, border: `1px solid ${typeColor}30`, borderRadius: '100px', padding: '3px 10px' }}>
                        <TypeIcon size={11} color={typeColor} />
                        <span style={{ fontSize: '10.5px', fontWeight: '700', color: typeColor, letterSpacing: '0.03em' }}>
                          {scheme.accidentType || 'General'}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={10} color="#9CA3AF" />
                        <span style={{ fontSize: '10.5px', fontWeight: '600', color: '#6B7280' }}>{scheme.state || 'All States'}</span>
                      </div>
                      <div style={{ marginLeft: 'auto', fontSize: '10px', fontWeight: '700', color: '#16A34A', background: '#F0FDF4', padding: '2px 8px', borderRadius: '100px', border: '1px solid #BBF7D0' }}>
                        Active
                      </div>
                    </div>

                    {/* Title */}
                    <h3 style={{ fontSize: '14.5px', fontWeight: '800', color: '#0F172A', marginBottom: '8px', lineHeight: 1.45 }}>
                      {scheme.title || scheme.schemeName}
                    </h3>

                    {/* Description */}
                    <p style={{ fontSize: '12.5px', color: '#6B7280', lineHeight: 1.65, marginBottom: '12px', flex: 1 }}>
                      {scheme.description}
                    </p>

                    {/* Eligibility */}
                    {(scheme.eligibilityDescription || scheme.eligibility) && (
                      <div style={{
                        padding: '10px 12px', background: '#F8FAFC', borderRadius: '8px',
                        fontSize: '11.5px', color: '#374151', lineHeight: 1.5,
                        borderLeft: `3px solid ${typeColor}`, marginBottom: '16px'
                      }}>
                        <strong>Eligibility: </strong>
                        {scheme.eligibilityDescription || scheme.eligibility}
                      </div>
                    )}
                  </div>

                  {/* Compensation Amount Row & Apply button at bottom */}
                  <div style={{
                    padding: '14px 20px', background: '#F8FAFC', borderTop: '1px solid #E2E8F0',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto'
                  }}>
                    <div>
                      <div style={{ fontSize: '9px', fontWeight: '700', color: '#94A3B8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Authorized Grant</div>
                      <div style={{ fontSize: '18px', fontWeight: '900', color: '#16A34A', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <IndianRupee size={15} style={{ strokeWidth: 2.5 }} />
                        {Number(scheme.amount || scheme.authorizedAmount || 0).toLocaleString('en-IN')}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleApply(scheme)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        gap: '6px', padding: '9px 16px', border: 'none', cursor: 'pointer',
                        background: typeColor, color: 'white',
                        borderRadius: '8px', fontSize: '12.5px', fontWeight: '700',
                        boxShadow: `0 4px 12px ${typeColor}30`,
                        transition: 'opacity 0.2s ease'
                      }}
                      onMouseEnter={e => e.currentTarget.style.opacity = 0.9}
                      onMouseLeave={e => e.currentTarget.style.opacity = 1}
                    >
                      Apply Now <ArrowRight size={13} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Schemes;
