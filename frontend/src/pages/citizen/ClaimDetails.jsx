import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Download, FileText, MapPin, Calendar, 
  Activity, ShieldCheck, CheckCircle2, CircleDashed, 
  AlertCircle, IndianRupee, Briefcase, User, Eye, MessageSquare, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { claimService } from '../../services/claimService';
import StatusBadge from '../../components/common/StatusBadge';
import api from '../../services/api';

const ClaimDetails = () => {
  const { id } = useParams();
  const [claim, setClaim] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClaim = async () => {
      try {
        const data = await claimService.getClaimById(id);
        if (data.success) {
          setClaim(data.claim);
        } else {
          setError(data.message || 'Claim details not found');
        }
      } catch (err) {
        setError('Failed to retrieve claim details.');
      } finally {
        setLoading(false);
      }
    };
    fetchClaim();
  }, [id]);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '16px', color: '#6B7280', fontFamily: "'Inter', sans-serif" }}>
        <CircleDashed size={32} color="#0B3D91" className="animate-spin" />
        <span style={{ fontSize: '13px', fontWeight: '600' }}>Decrypting and loading claim dossier...</span>
      </div>
    );
  }

  if (error || !claim) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '16px', textAlign: 'center', fontFamily: "'Inter', sans-serif" }}>
        <AlertCircle size={48} color="#EA4335" />
        <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>{error || 'Error loading claim dossier'}</h3>
        <Link to="/citizen/my-claims" style={{ padding: '10px 20px', background: '#0B3D91', color: 'white', borderRadius: '8px', fontSize: '13px', fontWeight: '700', textDecoration: 'none' }}>
          Back to My Claims
        </Link>
      </div>
    );
  }

  // Simplified stages list hiding internal police & officer audits
  const stages = [
    { label: "Claim Submitted", status: "completed", date: new Date(claim.createdAt).toLocaleDateString() },
    { 
      label: "Claim Audit", 
      status: claim.status === 'Pending' ? 'active' : (claim.status === 'Rejected' ? 'failed' : 'completed'), 
      date: claim.status === 'Pending' ? 'Under official audit' : (claim.status === 'Rejected' ? 'Rejected' : 'Approved') 
    },
    { 
      label: "Relief Disbursal", 
      status: claim.status === 'Approved' ? 'completed' : 'pending', 
      date: claim.status === 'Approved' ? 'Ex-gratia amount transferred' : 'Awaiting approval' 
    }
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header bar */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link to="/citizen/my-claims" style={{ width: '36px', height: '36px', border: '1px solid #E2E8F0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', textDecoration: 'none' }}>
            <ArrowLeft size={16} color="#374151" />
          </Link>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>Claim Dossier Details</h2>
              <StatusBadge status={claim.status} />
            </div>
            <p style={{ fontSize: '11px', fontFamily: 'monospace', color: '#6B7280', marginTop: '2px' }}>ID: #{claim._id.toUpperCase()}</p>
          </div>
        </div>
      </div>

      {/* Official remarks */}
      {claim.adminRemarks && (
        <div style={{ padding: '20px', background: '#E6F4EA', border: '1px solid #BBF7D0', borderRadius: '16px' }}>
          <h4 style={{ fontSize: '12px', fontWeight: '800', color: '#137333', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <MessageSquare size={14} /> Response from Nodal Officer
          </h4>
          <p style={{ fontSize: '13px', color: '#1F2937', background: 'white', padding: '14px', borderRadius: '8px', border: '1px solid #E2E8F0', lineHeight: '1.6' }}>
            "{claim.adminRemarks}"
          </p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' }}>
        
        {/* Left Column: Progress checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ background: '#0F172A', borderRadius: '16px', padding: '24px', color: 'white' }}>
            <h3 style={{ fontSize: '12px', fontWeight: '800', color: '#34A853', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={16} /> Progress Checklist
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '11px', top: '4px', bottom: '4px', width: '2px', background: 'rgba(255,255,255,0.1)' }} />
              {stages.map((stage, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
                  <div style={{ 
                    width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: stage.status === 'completed' ? '#34A853' : stage.status === 'active' ? '#1A73E8' : stage.status === 'failed' ? '#EA4335' : 'rgba(255,255,255,0.1)',
                    border: stage.status === 'active' ? '2px solid white' : 'none'
                  }}>
                    {stage.status === 'completed' ? <CheckCircle2 size={12} color="white" /> : 
                     stage.status === 'active' ? <CircleDashed size={12} color="white" className="animate-spin" /> : 
                     stage.status === 'failed' ? <AlertCircle size={12} color="white" /> : <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '13px', fontWeight: '700', color: stage.status === 'pending' ? 'rgba(255,255,255,0.4)' : 'white' }}>{stage.label}</h4>
                    <span style={{ fontSize: '11px', color: '#64748B', display: 'block', marginTop: '2px' }}>{stage.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <ShieldCheck size={28} color="#0B3D91" style={{ marginBottom: '12px' }} />
            <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Secure National Registry</h4>
            <p style={{ fontSize: '12px', color: '#6B7280', lineHeight: '1.6' }}>
              Claim dossier is synchronized with on-disk database utilizing AES-256 standard encryption keys.
            </p>
          </div>

        </div>

        {/* Right Column: Claim details */}
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '32px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            {/* Claimant Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: '800', color: '#0B3D91', borderBottom: '1px solid #F1F3F4', paddingBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Claimant Details</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Claimant Name</span>
                  <span style={{ fontWeight: '700', color: '#0F172A' }}>{claim.claimantName}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Relation to Deceased</span>
                  <span style={{ fontWeight: '600', color: '#374151' }}>{claim.relation}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Contact Phone</span>
                  <span style={{ fontWeight: '600', color: '#374151' }}>{claim.phone || 'N/A'}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Residential Address</span>
                  <span style={{ fontWeight: '600', color: '#374151', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={12} color="#16A34A" /> {claim.address}, {claim.district}, {claim.state}
                  </span>
                </div>
              </div>
            </div>

            {/* Incident Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: '800', color: '#EA580C', borderBottom: '1px solid #F1F3F4', paddingBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Accident & Victim</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Deceased Victim</span>
                  <span style={{ fontWeight: '700', color: '#0F172A' }}>{claim.deceasedName}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Accident Category</span>
                  <span style={{ fontWeight: '600', color: '#374151' }}>{claim.accidentType}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>FIR Number</span>
                  <span style={{ fontWeight: '600', color: '#374151' }}>{claim.policeFirNumber}</span>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Spot Location</span>
                  <span style={{ fontWeight: '600', color: '#374151' }}>{claim.accidentLocation || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Nominee details */}
          <div>
            <h4 style={{ fontSize: '12px', fontWeight: '800', color: '#16A34A', borderBottom: '1px solid #F1F3F4', paddingBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '16px' }}>Nominee Bank details</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '20px', borderRadius: '12px', fontSize: '13px' }}>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Claim Amount</span>
                <span style={{ fontSize: '18px', fontWeight: '800', color: '#16A34A' }}>₹{Number(claim.authorizedAmount || 0).toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Account Nominee</span>
                <span style={{ fontWeight: '700', color: '#0F172A' }}>{claim.nomineeName}</span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: '600', display: 'block', marginBottom: '2px' }}>Nominee Bank (IFSC)</span>
                <span style={{ fontWeight: '600', color: '#374151', fontFamily: 'monospace' }}>{claim.bankName} ({claim.ifscCode})</span>
              </div>
            </div>
          </div>

          {/* Secure uploads view info */}
          <div>
            <h4 style={{ fontSize: '12px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F3F4', paddingBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '16px' }}>Uploaded Proof Attachments</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
              {[
                { key: "aadhaarProof", label: "Aadhaar Proof", exists: !!claim.aadhaarProofUrl },
                { key: "deathCertificate", label: "Death Certificate", exists: !!claim.deathCertificateUrl },
                { key: "firCopy", label: "FIR Police Copy", exists: !!claim.firCopyUrl },
                { key: "accidentImage", label: "Accident Photo", exists: !!claim.accidentImageUrl },
                { key: "vehicleImage", label: "Vehicle Photo", exists: !!claim.vehicleImageUrl }
              ].filter(doc => doc.exists).map((doc) => (
                <div 
                  key={doc.key} 
                  style={{ padding: '12px 16px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '12px', fontWeight: '600', color: '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <span>{doc.label}</span>
                  <span style={{ fontSize: '10px', color: '#16A34A', fontWeight: '700' }}>Securely Archived</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '11px', color: '#6B7280', marginTop: '12px', fontStyle: 'italic' }}>
              🛡️ For absolute security, uploaded documents can only be decrypted and viewed by authorized Nodal Officers.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ClaimDetails;
