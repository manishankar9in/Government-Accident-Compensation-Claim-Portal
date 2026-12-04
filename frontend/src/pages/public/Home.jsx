import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, FilePlus, Activity, Award, ArrowRight, 
  MapPin, ChevronRight, ChevronDown, HelpCircle, Landmark, CheckCircle,
  FileText, Clock, Search, BookOpen, AlertCircle
} from 'lucide-react';
import { schemeService } from '../../services/schemeService';
import { claimService } from '../../services/claimService';
import useAuth from '../../hooks/useAuth';
import { getSchemePosterUrl, getSchemeAmount, getSchemeTitle, getSchemeEligibility } from '../../utils/schemeMedia';

// ── Default Schemes fallback - Comprehensive state coverage ───────────────────────────────────────────────────
const defaultSchemes = [
  {
    _id: 'd1',
    title: 'Andhra Pradesh State Road Transport Accident Scheme',
    description: 'Ex-gratia compensation for passengers injured or killed in APSRTC bus accidents. Covers death and permanent disability.',
    state: 'Andhra Pradesh',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'Legal heirs of passengers traveling in APSRTC buses.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd2',
    title: 'Telangana TSRTC Bus Accident Relief Fund',
    description: 'Compensation for victims of TSRTC bus accidents across Telangana state routes.',
    state: 'Telangana',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'Passengers with valid tickets in TSRTC buses.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd3',
    title: 'Maharashtra MSRTC Accident Compensation Scheme',
    description: 'State government relief for MSRTC bus accident victims including ST bus passengers.',
    state: 'Maharashtra',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'Legal heirs of MSRTC bus passengers.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd4',
    title: 'Karnataka KSRTC Bus Accident Relief',
    description: 'Compensation for KSRTC bus accident victims across Karnataka state routes.',
    state: 'Karnataka',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'KSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd5',
    title: 'Tamil Nadu State Transport Accident Scheme',
    description: 'Ex-gratia for TNSTC bus accident victims across Tamil Nadu.',
    state: 'Tamil Nadu',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'Passengers of Tamil Nadu State Transport Corporation.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd6',
    title: 'Kerala KSRTC Accident Relief Fund',
    description: 'Compensation for KSRTC bus accident victims in Kerala state.',
    state: 'Kerala',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'KSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd7',
    title: 'Railway Passenger Accident Relief Fund',
    description: 'Direct payout to victims of train derailments, collisions, and unmanned level crossing accidents across Indian Railways zones.',
    state: 'All India',
    accidentType: 'Railway Accident',
    amount: 800000,
    eligibilityDescription: 'Passengers with valid train tickets or platform passes.',
    posterUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd8',
    title: 'NHAI National Highway Solatium Fund',
    description: 'Compensation under Motor Vehicles Act for hit-and-run fatalities and accidents on National Highways managed by NHAI.',
    state: 'National Highways',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'Families of victims affected on NHAI-maintained NH roads.',
    posterUrl: 'https://images.unsplash.com/photo-1588614959060-4d144f28b207?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd9',
    title: 'Delhi Transport Accident Relief Scheme',
    description: 'Compensation for DTC bus accident victims in Delhi NCR region.',
    state: 'Delhi',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'DTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd10',
    title: 'Uttar Pradesh State Road Accident Scheme',
    description: 'UPSRTC bus accident compensation for passengers across UP state.',
    state: 'Uttar Pradesh',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'UPSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd11',
    title: 'West Bengal State Transport Accident Fund',
    description: 'Compensation for WBTC bus accident victims across West Bengal.',
    state: 'West Bengal',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'WBTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd12',
    title: 'Gujarat State Road Accident Relief',
    description: 'GSRTC bus accident compensation for passengers across Gujarat.',
    state: 'Gujarat',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'GSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd13',
    title: 'Rajasthan RSRTC Accident Compensation',
    description: 'Compensation for RSRTC bus accident victims across Rajasthan.',
    state: 'Rajasthan',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'RSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd14',
    title: 'Punjab Roadways Accident Relief',
    description: 'Punbus and Punjab Roadways accident compensation scheme.',
    state: 'Punjab',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'Punjab Roadways bus passengers.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd15',
    title: 'Haryana Roadways Accident Scheme',
    description: 'Compensation for Haryana Roadways bus accident victims.',
    state: 'Haryana',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'Haryana Roadways bus passengers.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd16',
    title: 'Bihar State Transport Accident Fund',
    description: 'BSRTC bus accident compensation for passengers across Bihar.',
    state: 'Bihar',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'BSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd17',
    title: 'Workplace Accident Ex-Gratia Scheme',
    description: 'Government relief for workers killed or permanently disabled in industrial or construction accidents not covered under ESIC.',
    state: 'All States',
    accidentType: 'Workplace / Industrial',
    amount: 150000,
    eligibilityDescription: 'Workers in unorganized sectors without formal insurance coverage.',
    posterUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd18',
    title: 'Natural Disaster Accident Relief Fund',
    description: 'Compensation for victims of accidents caused by natural disasters — floods, earthquakes, lightning — on public property.',
    state: 'Disaster Affected Areas',
    accidentType: 'Natural Disaster',
    amount: 400000,
    eligibilityDescription: 'Citizens affected in officially notified disaster zones.',
    posterUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd19',
    title: 'Madhya Pradesh State Road Accident Scheme',
    description: 'Compensation for MPSRTC bus accident victims across MP.',
    state: 'Madhya Pradesh',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'MPSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: 'd20',
    title: 'Odisha State Transport Accident Fund',
    description: 'OSRTC bus accident compensation for passengers across Odisha.',
    state: 'Odisha',
    accidentType: 'Road Accident',
    amount: 200000,
    eligibilityDescription: 'OSRTC bus passengers with valid tickets.',
    posterUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  }
];

const statesList = [
  'All States',
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
];


const Home = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [schemes, setSchemes] = useState([]);
  const [stats, setStats] = useState({ total: 14820, approved: 11930, pending: 2104, schemes: 12 });
  const [loading, setLoading] = useState(true);
  
  // State schemes explorer state
  const [selectedState, setSelectedState] = useState('All States');
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch schemes once on mount (removed admin claims fetch to avoid 401 errors on public page)
  useEffect(() => {
    const fetchData = async () => {
      let loadedSchemes = defaultSchemes;

      try {
        const res = await schemeService.getAllSchemes();
        const schemeList = res.schemes || [];
        loadedSchemes = schemeList.length > 0 ? schemeList : defaultSchemes;
        setSchemes(loadedSchemes);
      } catch (e) {
        setSchemes(defaultSchemes);
      }

      // Use default stats for public page (no admin claims fetch)
      setStats({
        total: 14820,
        approved: 11930,
        pending: 2104,
        schemes: loadedSchemes.length || 12
      });

      setLoading(false);
    };
    fetchData();
  }, []);

  const displaySchemes = schemes.length > 0 ? schemes : defaultSchemes;

  // Filter schemes based on selected state and search term
  const filteredSchemes = displaySchemes.filter(s => {
    const title = (s.title || s.schemeName || '').toLowerCase();
    const desc = (s.description || '').toLowerCase();
    const state = (s.state || '').toLowerCase();
    
    const matchesSearch = !searchTerm || title.includes(searchTerm.toLowerCase()) || desc.includes(searchTerm.toLowerCase());
    
    let matchesState = false;
    if (selectedState === 'All States') {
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
    
    return matchesSearch && matchesState;
  });

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#090D16', color: '#F1F5F9', minHeight: '100vh', overflow: 'hidden', position: 'relative' }}>
      
      {/* ── BACKGROUND GLOWS (Vercel Style) ──────────────────────── */}
      <div style={{ position: 'absolute', top: '-10%', left: '10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(26,115,232,0.1) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', top: '25%', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        
        {/* ── HERO SECTION ────────────────────────────────────────── */}
        <section style={{ padding: '80px 0 60px', borderBottom: '1px solid #1E293B', position: 'relative' }}>
          {/* Subtle grid lines background */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />
          
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', textAlign: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(26,115,232,0.12)', border: '1px solid rgba(26,115,232,0.25)', borderRadius: '100px', padding: '6px 16px', marginBottom: '24px' }}>
                <span style={{ width: '6px', height: '6px', background: '#3b82f6', borderRadius: '50%' }} className="animate-pulse" />
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#93c5fd', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Government ex-gratia compensation network</span>
              </div>

              <h1 style={{ fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: '900', letterSpacing: '-0.03em', lineHeight: '1.1', color: 'white', maxWidth: '850px', margin: '0 auto 20px' }}>
                GovRelief — National <br />
                <span style={{ background: 'linear-gradient(90deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Accident Relief Network</span>
              </h1>
              
              <p style={{ fontSize: '16px', color: '#94a3b8', maxWidth: '640px', margin: '0 auto 40px', lineHeight: '1.6' }}>
                A secure digital gateway for citizens to claim ex-gratia compensation for road, railway, and workplace incidents. Monitored by designated state nodal officers.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px' }}>
                <Link to="/citizen/submit-claim" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 28px', background: '#1A73E8', color: 'white', borderRadius: '10px', fontSize: '14px', fontWeight: '700', textDecoration: 'none', transition: 'all 0.2s ease', boxShadow: '0 4px 14px rgba(26,115,232,0.4)' }}>
                  <FilePlus size={16} /> Submit Compensation Claim <ArrowRight size={14} />
                </Link>
                <Link to="/admin-login" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 28px', background: '#1E293B', border: '1px solid #334155', color: '#E2E8F0', borderRadius: '10px', fontSize: '14px', fontWeight: '700', textDecoration: 'none', transition: 'all 0.2s' }}>
                  Officer Console Login
                </Link>
              </div>
            </motion.div>

            {/* Quick Metrics Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1px', background: '#1E293B', borderRadius: '16px', overflow: 'hidden', border: '1px solid #334155', width: '100%', margin: '0 auto' }}>
              {[
                { label: 'Claims Audited & Settled', value: stats.approved.toLocaleString() + '+', color: '#10b981' },
                { label: 'Total Claims Received', value: stats.total.toLocaleString() + '+', color: '#3b82f6' },
                { label: 'Pending Processing', value: stats.pending.toLocaleString(), color: '#f59e0b' },
                { label: 'Active Statutory Schemes', value: displaySchemes.length, color: '#a78bfa' }
              ].map((m, i) => (
                <div key={i} style={{ background: '#0F172A', padding: '20px 16px', textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: m.color, marginBottom: '4px' }}>{m.value}</div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{m.label}</div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── FEATURED SCHEMES ─────────────────────────────────────── */}
        <section style={{ padding: '72px 0', borderBottom: '1px solid #1E293B' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px', marginBottom: '36px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#3b82f6', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>Government Scheme Database</div>
                <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'white', letterSpacing: '-0.02em' }}>Featured Compensation Schemes</h2>
                <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '560px', marginTop: '8px', lineHeight: 1.6 }}>
                  Browse active ex-gratia schemes with authorized amounts, eligibility, and official posters.
                </p>
              </div>
              <Link
                to="/schemes"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#1E293B', border: '1px solid #334155', color: '#E2E8F0', borderRadius: '10px', fontSize: '13px', fontWeight: '700', textDecoration: 'none', boxShadow: '0 4px 14px rgba(0,0,0,0.2)' }}
              >
                View All Schemes <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {(displaySchemes.slice(0, 6)).map((scheme) => {
                const poster = getSchemePosterUrl(scheme);
                const title = getSchemeTitle(scheme);
                const amount = getSchemeAmount(scheme);
                const eligibility = getSchemeEligibility(scheme);

                return (
                  <motion.div
                    key={scheme._id}
                    whileHover={{ y: -4 }}
                    style={{
                      background: '#0F172A',
                      border: '1px solid #1E293B',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.25)'
                    }}
                  >
                    <div style={{ height: '160px', position: 'relative', background: 'linear-gradient(135deg, #1E293B, #0F172A)' }}>
                      {poster ? (
                        <img src={poster} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.target.style.display = 'none'; }} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', fontSize: '13px', fontWeight: '600' }}>Scheme Poster</div>
                      )}
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(9,13,22,0.85) 100%)' }} />
                      <span style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(15,23,42,0.85)', padding: '4px 10px', borderRadius: '6px', fontSize: '10px', fontWeight: '700', color: '#94a3b8' }}>{scheme.state}</span>
                    </div>

                    <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <span style={{ fontSize: '10px', fontWeight: '700', color: '#60a5fa', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{scheme.accidentType || 'General'}</span>
                      <h3 style={{ fontSize: '15px', fontWeight: '800', color: 'white', lineHeight: 1.4 }}>{title}</h3>
                      <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.6, flex: 1 }}>{scheme.description}</p>
                      {eligibility && (
                        <p style={{ fontSize: '11px', color: '#64748B', borderTop: '1px solid #1E293B', paddingTop: '10px' }}>
                          <strong style={{ color: '#94a3b8' }}>Eligibility:</strong> {eligibility}
                        </p>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid #1E293B' }}>
                        <div>
                          <span style={{ display: 'block', fontSize: '10px', color: '#64748B', fontWeight: '600' }}>PAYOUT</span>
                          <span style={{ fontSize: '18px', fontWeight: '900', color: '#10b981' }}>₹{amount.toLocaleString('en-IN')}</span>
                        </div>
                        <Link
                          to={isLoggedIn ? `/citizen/submit-claim?schemeId=${scheme._id}` : '/login'}
                          style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 16px', background: '#1A73E8', color: 'white', borderRadius: '8px', fontSize: '12px', fontWeight: '700', textDecoration: 'none', boxShadow: '0 4px 12px rgba(26,115,232,0.35)' }}
                        >
                          Apply <ChevronRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── VIEW ALL SCHEMES CTA ─────────────────────────────────── */}
        <section style={{ padding: '48px 0', borderBottom: '1px solid #1E293B' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', textAlign: 'center' }}>
            <Link
              to="/schemes"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '16px 40px', background: 'linear-gradient(135deg, #1A73E8, #0B3D91)', color: 'white', borderRadius: '12px', fontSize: '16px', fontWeight: '700', textDecoration: 'none', boxShadow: '0 8px 24px rgba(26,115,232,0.35)' }}
            >
              <BookOpen size={20} />
              Browse All {displaySchemes.length} Schemes <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        {/* ── HOW IT WORKS SECTION ────────────────────────────────── */}
        <section style={{ padding: '80px 0', borderBottom: '1px solid #1E293B' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '50px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#3b82f6', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Department Workflow</div>
              <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'white', letterSpacing: '-0.02em' }}>How the Claim Settlement Works</h2>
              <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '580px', margin: '0 auto' }}>
                Follow our streamlined digital process from registration to relief disbursal.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
              {[
                { step: '01', title: 'Aadhaar Link & Login', desc: 'Securely authenticate using your details. The portal links you with your state of residence.', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
                { step: '02', title: 'File Secure Claim', desc: 'Select the accident type. The system automatically fetches your eligible state scheme and money. Upload required certificates.', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
                { step: '03', title: 'Audit and Disbursal', desc: 'Your state officer reviews, decrypts, and verifies documents. Approved funds are directly credited via Bank Transfer.', color: '#10b981', bg: 'rgba(16,185,129,0.1)' }
              ].map((s, i) => (
                <div key={i} style={{ background: '#0F172A', border: '1px solid #1E293B', borderRadius: '16px', padding: '32px', position: 'relative' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, fontWeight: '900', fontSize: '16px', marginBottom: '24px' }}>
                    {s.step}
                  </div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'white', marginBottom: '12px' }}>{s.title}</h3>
                  <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6' }}>{s.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;
