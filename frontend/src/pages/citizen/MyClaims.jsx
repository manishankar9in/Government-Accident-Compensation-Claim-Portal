import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FilePlus, ClipboardList, Activity, MapPin, Send, Star, 
  ArrowRightCircle, User, Phone, CreditCard, FileText, Bell, 
  CheckCircle, CircleDashed, AlertCircle, Eye, MessageSquare, Landmark, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import useAuth from '../../hooks/useAuth';
import useClaims from '../../hooks/useClaims';
import StatusBadge from '../../components/common/StatusBadge';
import api from '../../services/api';

const MyClaims = () => {
  const { user, profile } = useAuth();
  const { claims, isLoading, fetchMyClaims } = useClaims();
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyClaims();
    setNotifications([
      { id: 1, title: 'Application Processed', message: 'Your claim verification is in progress.', time: 'Just now' },
      { id: 2, title: 'Profile Synchronized', message: 'Your account is linked with the National Registry.', time: '1 hour ago' }
    ]);
  }, [fetchMyClaims]);

  const activeClaim = claims[0];

  const handleViewDocument = async (claimId, field) => {
    try {
      const response = await api.get(`/claims/${claimId}/document/${field}`, {
        responseType: 'blob'
      });
      const blob = new Blob([response.data], { type: response.headers['content-type'] });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
    } catch (err) {
      alert("Failed to retrieve and decrypt requested document securely.");
      console.error(err);
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Welcome Banner */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A' }}>Welcome back, {profile?.name || "Citizen User"}</h2>
          <p style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px' }}>Manage your ex-gratia compensation claims and track department clearances</p>
        </div>
        <Link to="/citizen/submit-claim" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#0B3D91', color: 'white', borderRadius: '10px', fontSize: '14px', fontWeight: '700', textDecoration: 'none', cursor: 'pointer' }}>
          <FilePlus size={16} /> Apply for New Claim
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' }}>
        
        {/* Left Column: Profile & Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Profile Summary */}
          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={16} color="#0B3D91" /> Profile Particulars
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Full Name</span>
                <span style={{ fontWeight: '700', color: '#0F172A' }}>{profile?.name}</span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Email Address</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{profile?.email}</span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Registered Mobile</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{profile?.phone || 'Not Synchronized'}</span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Aadhaar Number</span>
                <span style={{ fontWeight: '600', color: '#374151', fontFamily: 'monospace' }}>
                  {profile?.aadhaar ? `xxxx xxxx ${profile.aadhaar.slice(-4)}` : 'Not Synchronized'}
                </span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Jurisdiction</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>
                  {profile?.district ? `${profile.district}, ${profile.state}` : 'Not Synchronized'}
                </span>
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={16} color="#EA580C" /> Recent Alerts
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {notifications.map(n => (
                <div key={n.id} style={{ padding: '12px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#0B3D91' }}>{n.title}</span>
                    <span style={{ fontSize: '10px', color: '#9CA3AF' }}>{n.time}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#4B5563', lineHeight: '1.4' }}>{n.message}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Claims Detail / Status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {activeClaim ? (
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Claim Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F1F3F4', paddingBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>Active Compensation Claim</h3>
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#0B3D91', fontWeight: '700' }}>ID: #{activeClaim._id.toUpperCase()}</span>
                </div>
                <StatusBadge status={activeClaim.status} />
              </div>

              {/* Data Summary */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '20px', borderRadius: '12px' }}>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Deceased Victim</span>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{activeClaim.deceasedName} ({activeClaim.relation})</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Accident Category</span>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{activeClaim.accidentType}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Police Station FIR</span>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{activeClaim.policeFirNumber}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Disbursal Nominee</span>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{activeClaim.nomineeName}</span>
                </div>
                <div style={{ gridColumn: 'span 2', paddingTop: '8px', borderTop: '1px solid #E2E8F0', marginTop: '4px' }}>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Compensation Amount</span>
                  <span style={{ fontSize: '20px', fontWeight: '800', color: '#16A34A' }}>₹{Number(activeClaim.authorizedAmount || 0).toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Officer Remarks */}
              {activeClaim.adminRemarks && (
                <div style={{ padding: '16px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '12px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#1A73E8', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <MessageSquare size={13} /> Officer Remarks
                  </span>
                  <p style={{ fontSize: '13px', color: '#1E40AF', lineHeight: '1.6' }}>"{activeClaim.adminRemarks}"</p>
                </div>
              )}

              {/* Secure uploads view */}
              <div>
                <h4 style={{ fontSize: '12px', fontWeight: '700', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '12px' }}>Submitted Documents (Encrypted)</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {[
                    { key: "aadhaarProof", label: "Aadhaar Proof", exists: !!activeClaim.aadhaarProofUrl },
                    { key: "deathCertificate", label: "Death Certificate", exists: !!activeClaim.deathCertificateUrl },
                    { key: "firCopy", label: "FIR Police Copy", exists: !!activeClaim.firCopyUrl },
                    { key: "accidentImage", label: "Accident Photo", exists: !!activeClaim.accidentImageUrl },
                    { key: "vehicleImage", label: "Vehicle Photo", exists: !!activeClaim.vehicleImageUrl }
                  ].filter(doc => doc.exists).map((doc) => (
                    <button 
                      key={doc.key} 
                      onClick={() => handleViewDocument(activeClaim._id, doc.key)}
                      style={{ padding: '8px 16px', background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '12px', fontWeight: '600', color: '#374151', display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                    >
                      <Eye size={13} color="#9CA3AF" /> {doc.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '60px 40px', textSet: 'center', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <ClipboardList size={48} color="#D1D5DB" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', marginBottom: '8px' }}>No claims filed yet</h3>
              <p style={{ fontSize: '13px', color: '#6B7280', maxWidth: '380px', margin: '0 auto 24px', lineHeight: '1.6' }}>
                You have not submitted any accident compensation dossiers yet. Click the button below to start your digital application.
              </p>
              <Link to="/citizen/submit-claim" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#0B3D91', color: 'white', borderRadius: '10px', fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
                Submit First Claim
              </Link>
            </div>
          )}

          {/* Submission history list */}
          {claims.length > 0 && (
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '12px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ClipboardList size={16} color="#0B3D91" /> Claim History Ledger
              </h3>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.05em' }}>
                      <th style={{ padding: '10px 12px' }}>Claim ID</th>
                      <th style={{ padding: '10px 12px' }}>Category</th>
                      <th style={{ padding: '10px 12px' }}>Nominee</th>
                      <th style={{ padding: '10px 12px' }}>Status</th>
                      <th style={{ padding: '10px 12px', textAlign: 'right' }}>Inspect</th>
                    </tr>
                  </thead>
                  <tbody>
                    {claims.map(claim => (
                      <tr key={claim._id} style={{ borderBottom: '1px solid #F1F3F4' }}>
                        <td style={{ padding: '12px', fontFamily: 'monospace', fontWeight: '700', color: '#0B3D91' }}>#{claim._id.slice(-8).toUpperCase()}</td>
                        <td style={{ padding: '12px', fontWeight: '600', color: '#374151' }}>{claim.accidentType}</td>
                        <td style={{ padding: '12px', fontWeight: '600', color: '#374151' }}>{claim.nomineeName}</td>
                        <td style={{ padding: '12px' }}><StatusBadge status={claim.status} /></td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>
                          <button onClick={() => navigate(`/citizen/claim/${claim._id}`)}
                            style={{ background: 'none', border: 'none', color: '#1A73E8', fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', padding: 0 }}
                          >
                            Inspect <ChevronRight size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default MyClaims;
