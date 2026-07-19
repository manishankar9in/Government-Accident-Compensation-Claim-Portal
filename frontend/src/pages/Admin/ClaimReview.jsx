import React, { useState } from 'react';
import { 
  CheckCircle, XCircle, ShieldAlert, 
  MapPin, Calendar, Activity, IndianRupee, User,
  FileText, Briefcase, Download, Eye, MessageSquare
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import api from '../../services/api';
import Modal from '../../components/common/Modal';

const ClaimReview = ({ dossier, onClose, onUpdateStatus }) => {
  const [remarks, setRemarks] = useState(dossier.adminRemarks || '');

  if (!dossier) return null;

  const handleViewDocument = async (field) => {
    try {
      const response = await api.get(`/claims/${dossier._id}/document/${field}`, {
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

  const handleAction = (status) => {
    const finalRemark = remarks.trim() || (status === 'Approved' ? 'Claim approved. Payout process initiated.' : 'Claim rejected due to verification issues.');
    onUpdateStatus(dossier._id, status, finalRemark);
  };

  return (
    <Modal 
      isOpen={true} 
      onClose={onClose} 
      title={`Review Claim Dossier (#${dossier._id.slice(-8).toUpperCase()})`} 
      size="lg"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
        
        {/* Subtitle status banner */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F8FAFC', padding: '12px 16px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: dossier.status === 'Pending' ? '#EA580C' : dossier.status === 'Approved' ? '#16A34A' : '#DC2626' }} />
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Current Status</span>
          </div>
          <StatusBadge status={dossier.status} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="grid-mobile-1">
          {/* Claimant Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontSize: '11px', fontWeight: '800', color: '#0B3D91', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0', paddingBottom: '6px' }}>Claimant Details</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', background: 'white', padding: '14px', border: '1px solid #E2E8F0', borderRadius: '12px', fontSize: '13px' }}>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Claimant Name</span>
                <span style={{ fontWeight: '700', color: '#0F172A' }}>{dossier.claimantName}</span>
              </div>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Relation to Deceased</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.relation}</span>
              </div>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Phone Number</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.phone || dossier.mobile}</span>
              </div>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>State / District</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.district}, {dossier.state}</span>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Full Home Address</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.address}</span>
              </div>
            </div>
          </div>

          {/* Incident Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0', paddingBottom: '6px' }}>Incident Details</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', background: 'white', padding: '14px', border: '1px solid #E2E8F0', borderRadius: '12px', fontSize: '13px' }}>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Deceased Victim</span>
                <span style={{ fontWeight: '700', color: '#0F172A' }}>{dossier.deceasedName}</span>
              </div>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Accident Type</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.accidentType}</span>
              </div>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Police FIR Number</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.policeFirNumber}</span>
              </div>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Accident Date/Time</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>
                  {dossier.accidentDateTime ? new Date(dossier.accidentDateTime).toLocaleString() : 'N/A'}
                </span>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Accident Location</span>
                <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.accidentLocation}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Nominee Bank Info */}
        <div>
          <h4 style={{ fontSize: '11px', fontWeight: '800', color: '#16A34A', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0', paddingBottom: '6px', marginBottom: '10px' }}>Nominee Bank Account</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', background: 'white', padding: '14px', border: '1px solid #E2E8F0', borderRadius: '12px', fontSize: '13px' }} className="grid-mobile-2">
            <div>
              <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Requested Amount</span>
              <span style={{ fontSize: '15px', fontWeight: '800', color: '#16A34A' }}>₹{Number(dossier.authorizedAmount || 0).toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Nominee Name</span>
              <span style={{ fontWeight: '700', color: '#0F172A' }}>{dossier.nomineeName}</span>
            </div>
            <div>
              <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>Bank Name</span>
              <span style={{ fontWeight: '600', color: '#374151' }}>{dossier.bankName}</span>
            </div>
            <div>
              <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', marginBottom: '2px', fontWeight: '600' }}>IFSC & Account</span>
              <span style={{ fontWeight: '600', color: '#374151', fontFamily: 'monospace' }}>
                {dossier.ifscCode} • {dossier.accountNumber ? `xxxx${dossier.accountNumber.slice(-4)}` : ""}
              </span>
            </div>
          </div>
        </div>

        {/* Encrypted Documents */}
        <div>
          <h4 style={{ fontSize: '11px', fontWeight: '800', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0', paddingBottom: '6px', marginBottom: '10px' }}>Proof Documents (AES-256 Decrypted on demand)</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }} className="grid-mobile-2">
            {[
              { key: "aadhaarProof", label: "Aadhaar Card ID", exists: !!dossier.aadhaarProofUrl },
              { key: "deathCertificate", label: "Death Certificate", exists: !!dossier.deathCertificateUrl },
              { key: "firCopy", label: "Police FIR Copy", exists: !!dossier.firCopyUrl },
              { key: "accidentImage", label: "Accident Photo", exists: !!dossier.accidentImageUrl },
              { key: "vehicleImage", label: "Vehicle Photo", exists: !!dossier.vehicleImageUrl }
            ].map((doc) => (
              <button 
                key={doc.key} 
                disabled={!doc.exists}
                onClick={() => handleViewDocument(doc.key)}
                style={{ 
                  padding: '10px 8px', border: '1px solid #E2E8F0', borderRadius: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                  background: doc.exists ? 'white' : '#F8FAFC', opacity: doc.exists ? 1 : 0.5, cursor: doc.exists ? 'pointer' : 'not-allowed',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => { if (doc.exists) e.currentTarget.style.borderColor = '#0B3D91'; }}
                onMouseLeave={e => { if (doc.exists) e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <Eye size={15} color={doc.exists ? '#0B3D91' : '#94A3B8'} />
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#374151', textAlign: 'center' }}>{doc.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action / Remarks Panel */}
        <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {(dossier.status === 'Approved' || dossier.status === 'Rejected' || dossier.status === 'Closed') ? (
            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: dossier.status === 'Approved' ? '#16A34A' : '#DC2626' }}>
                <CheckCircle size={16} />
                <span style={{ fontSize: '13px', fontWeight: '700' }}>
                  This case is closed and marked as {dossier.status}.
                </span>
              </div>
              {dossier.adminRemarks && (
                <div style={{ fontSize: '12px', color: '#475569', marginTop: '4px' }}>
                  <strong>Officer Remarks:</strong> "{dossier.adminRemarks}"
                </div>
              )}
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MessageSquare size={13} color="#0B3D91" /> Send Message/Remarks to Claimant *
                </label>
                <textarea
                  placeholder="e.g. 'Approved ex-gratia amount. Payout transferred.' or reason for rejection/hold details..."
                  value={remarks}
                  onChange={e => setRemarks(e.target.value)}
                  style={{ width: '100%', minHeight: '60px', padding: '10px 12px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginTop: '10px' }}>
                <div style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldAlert size={14} color="#EA580C" /> Verify police records before approvals.
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => handleAction('Rejected')}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', fontSize: '13px', fontWeight: '700', color: '#DC2626', cursor: 'pointer', transition: 'all 0.2s ease' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
                    onMouseLeave={e => e.currentTarget.style.background = '#FEF2F2'}
                  >
                    <XCircle size={14} /> Reject Claim
                  </button>
                  <button 
                    onClick={() => handleAction('Approved')}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 20px', background: '#16A34A', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', color: 'white', cursor: 'pointer', transition: 'all 0.2s ease' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#15803D'}
                    onMouseLeave={e => e.currentTarget.style.background = '#16A34A'}
                  >
                    <CheckCircle size={14} /> Approve & Disburse
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </Modal>
  );
};

export default ClaimReview;
