import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, CheckCircle, Clock, AlertCircle, XCircle, FileText, Phone, ShieldCheck, Loader, ArrowRight } from 'lucide-react';
import { claimService } from '../../services/claimService';

const statusSteps = [
  { key: 'Submitted', label: 'Submitted', color: '#1A73E8', icon: FileText },
  { key: 'Under Verification', label: 'Under Verification', color: '#7C3AED', icon: Search },
  { key: 'Police Approved', label: 'Police Approved', color: '#0891B2', icon: ShieldCheck },
  { key: 'Medical Approved', label: 'Medical Approved', color: '#16A34A', icon: CheckCircle },
  { key: 'Under Review', label: 'Officer Review', color: '#EA580C', icon: Clock },
  { key: 'Payment Sent', label: 'Payment Sent', color: '#7C3AED', icon: ArrowRight },
  { key: 'Approved', label: 'Compensation Released', color: '#16A34A', icon: CheckCircle },
];

const getStepIndex = (status) => {
  if (!status) return -1;
  if (status.includes('Pending')) return 0;
  if (status.includes('Under Verification')) return 1;
  if (status.includes('Approved') && !status.includes('Rejected')) {
    if (status.includes('Payment') || status.includes('Sent')) return 5;
    return 6;
  }
  if (status.includes('Under Review')) return 4;
  if (status.includes('Rejected')) return -2;
  return 0;
};

const TrackClaim = () => {
  const [searchParams] = useSearchParams();
  const [claimId, setClaimId] = useState(searchParams.get('id') || '');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  // Auto-search if ID in URL
  useEffect(() => {
    if (searchParams.get('id')) {
      handleSearch(null, searchParams.get('id'));
    }
  }, []);

  const handleSearch = async (e, preId) => {
    if (e) e.preventDefault();
    const id = preId || claimId;
    if (!id.trim()) { setError('Please enter a Claim ID.'); return; }
    
    setLoading(true);
    setError('');
    setResult(null);
    setSearched(true);

    try {
      const res = await claimService.trackClaim(id.trim(), phone);
      if (res.success && res.claim) {
        setResult(res.claim);
      } else {
        setError(res.message || 'Claim not found. Please verify the Claim ID and phone number.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to find claim. Please check the Claim ID.');
    } finally {
      setLoading(false);
    }
  };

  const currentStep = result ? getStepIndex(result.status) : -1;
  const isRejected = result?.status?.includes('Rejected');

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', padding: '48px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Home</Link>
            <ChevronRight size={12} color="rgba(255,255,255,0.4)" />
            <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>Track Claim</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: 'white', marginBottom: '8px' }}>Track Your Claim</h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>Enter your Claim ID to check real-time status</p>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 1.5rem 80px' }}>
        
        {/* Search Form */}
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Claim Status Lookup</h2>
          <p style={{ fontSize: '13px', color: '#6B7280', marginBottom: '24px' }}>Enter your Claim ID (received after submission) to check current status</p>
          
          <form onSubmit={handleSearch}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '12px', alignItems: 'end' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>CLAIM ID *</label>
                <input
                  placeholder="e.g. 64f8a9b1c234..."
                  value={claimId}
                  onChange={e => setClaimId(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', color: '#0F172A', background: '#F8FAFC', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>PHONE (OPTIONAL)</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', color: '#0F172A', background: '#F8FAFC', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                />
              </div>
              <button type="submit" disabled={loading}
                style={{ padding: '12px 24px', background: '#0B3D91', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? <Loader size={14} className="animate-spin" /> : <Search size={14} />}
                {loading ? 'Searching...' : 'Track Claim'}
              </button>
            </div>
          </form>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px 20px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '12px', marginBottom: '24px' }}>
            <AlertCircle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#DC2626', marginBottom: '2px' }}>Claim Not Found</div>
              <div style={{ fontSize: '13px', color: '#7F1D1D' }}>{error}</div>
            </div>
          </div>
        )}

        {/* Result */}
        {result && (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              
              {/* Claim Header */}
              <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', marginBottom: '4px' }}>
                      {result.claimantName || result.deceasedName}
                    </h3>
                    <p style={{ fontSize: '13px', color: '#6B7280' }}>Claim ID: <span style={{ fontFamily: 'monospace', color: '#0B3D91', fontWeight: '700' }}>{result._id}</span></p>
                  </div>
                  <div style={{ padding: '8px 18px', borderRadius: '100px', background: isRejected ? '#FEF2F2' : result.status?.includes('Approved') ? '#F0FDF4' : '#FFF7ED', border: `1px solid ${isRejected ? '#FECACA' : result.status?.includes('Approved') ? '#BBF7D0' : '#FDBA74'}`, fontSize: '13px', fontWeight: '700', color: isRejected ? '#DC2626' : result.status?.includes('Approved') ? '#16A34A' : '#EA580C' }}>
                    {result.status}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                  {[
                    { label: 'Accident Type', value: result.accidentType },
                    { label: 'State / District', value: `${result.state || '—'} / ${result.district || '—'}` },
                    { label: 'Date of Filing', value: new Date(result.createdAt).toLocaleDateString('en-IN') },
                    { label: 'Phone', value: result.phone },
                  ].map((d, i) => d.value ? (
                    <div key={i} style={{ padding: '14px', background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                      <div style={{ fontSize: '10px', fontWeight: '700', color: '#9CA3AF', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '4px' }}>{d.label}</div>
                      <div style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A' }}>{d.value}</div>
                    </div>
                  ) : null)}
                </div>

                {result.adminRemarks && (
                  <div style={{ marginTop: '20px', padding: '16px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '12px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#1A73E8', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '6px' }}>Officer Remarks</div>
                    <p style={{ fontSize: '13px', color: '#1E40AF', lineHeight: '1.6' }}>{result.adminRemarks}</p>
                  </div>
                )}
              </div>

              {/* Status Timeline */}
              {!isRejected && (
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '28px' }}>Verification Progress</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    {statusSteps.map((step, i) => {
                      const done = i <= currentStep;
                      const active = i === currentStep;
                      const Icon = step.icon;
                      return (
                        <div key={i} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', paddingBottom: i < statusSteps.length - 1 ? '28px' : '0', position: 'relative' }}>
                          {i < statusSteps.length - 1 && (
                            <div style={{ position: 'absolute', left: '19px', top: '40px', bottom: '0', width: '2px', background: done ? step.color : '#E2E8F0', zIndex: 0 }} />
                          )}
                          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: done ? step.color : '#F1F5F9', border: `2px solid ${done ? step.color : '#E2E8F0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1, boxShadow: active ? `0 0 0 4px ${step.color}22` : 'none', transition: 'all 0.3s ease' }}>
                            <Icon size={16} color={done ? 'white' : '#9CA3AF'} />
                          </div>
                          <div style={{ flex: 1, padding: '8px 0' }}>
                            <h4 style={{ fontSize: '14px', fontWeight: done ? '700' : '600', color: done ? '#0F172A' : '#9CA3AF', marginBottom: '4px' }}>{step.label}</h4>
                            {active && <div style={{ fontSize: '12px', fontWeight: '600', color: step.color, display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: step.color }} /> Current Stage</div>}
                            {done && !active && <div style={{ fontSize: '12px', fontWeight: '600', color: '#16A34A' }}>✓ Completed</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {isRejected && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
                  <XCircle size={40} color="#DC2626" style={{ marginBottom: '12px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#DC2626', marginBottom: '8px' }}>Claim Rejected</h3>
                  <p style={{ fontSize: '14px', color: '#7F1D1D', lineHeight: '1.6', maxWidth: '400px', margin: '0 auto 20px' }}>
                    {result.adminRemarks || 'Your claim has been rejected. Please contact support for more information.'}
                  </p>
                  <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 24px', background: '#DC2626', color: 'white', borderRadius: '10px', textDecoration: 'none', fontSize: '14px', fontWeight: '700' }}>
                    Contact Support
                  </Link>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {!result && !loading && searched && !error && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <FileText size={48} color="#E2E8F0" style={{ marginBottom: '16px' }} />
            <p style={{ fontSize: '16px', fontWeight: '600', color: '#6B7280' }}>No results found</p>
          </div>
        )}

        {/* Help Section */}
        <div style={{ marginTop: '40px', background: '#F0F9FF', border: '1px solid #BAE6FD', borderRadius: '16px', padding: '24px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0C4A6E', marginBottom: '12px' }}>Need Help?</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '600', color: '#0369A1' }}>
              <Phone size={14} /> Helpline: 1800-11-4555 (Toll Free)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '600', color: '#0369A1' }}>
              Find Claim ID in your registration acknowledgment email
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackClaim;
