import React, { useEffect, useState } from 'react';
import { 
  Search, Filter, Activity, FileText, ChevronRight, 
  MapPin, Clock, Calendar, ShieldCheck, Download,
  ArrowRightCircle, CheckCircle2, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../../hooks/useAuth';
import useClaims from '../../hooks/useClaims';
import { claimService } from '../../services/claimService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import ClaimReview from './ClaimReview';

const AdminClaimsFullTable = () => {
  const { profile } = useAuth();
  const { claims, setClaims, isLoading, fetchAllClaims } = useClaims();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [activeDossier, setActiveDossier] = useState(null);

  useEffect(() => {
    fetchAllClaims();
  }, [fetchAllClaims]);

  const handleUpdateStatus = async (id, status, remark) => {
    try {
      const data = await claimService.updateClaimStatus(id, { status, adminRemark: remark });
      if (data.success) {
        setClaims(claims.map(c => c._id === id ? { ...c, status, adminRemarks: remark } : c));
        setActiveDossier(null);
      }
    } catch (err) {
      console.error("Status Sync Failure:", err);
    }
  };

  const filteredClaims = claims.filter(c => {
    const isOfficer = profile?.role === 'officer';
    const activeState = profile?.state;
    if (isOfficer && activeState) {
      if (c.state?.toLowerCase() !== activeState.toLowerCase()) {
        return false;
      }
    }
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      (c.claimantName || '').toLowerCase().includes(searchLower) ||
      (c.deceasedName || '').toLowerCase().includes(searchLower) ||
      (c.policeFirNumber || '').toLowerCase().includes(searchLower) ||
      (c.district || '').toLowerCase().includes(searchLower) ||
      (c.state || '').toLowerCase().includes(searchLower) ||
      (c.address || '').toLowerCase().includes(searchLower) ||
      (c.accidentLocation || '').toLowerCase().includes(searchLower) ||
      c._id.toLowerCase().includes(searchLower);
    const matchesStatus = selectedStatus === 'All' || c.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    { 
      header: 'Claim ID', 
      accessor: '_id',
      cell: (row) => <span style={{ fontFamily: 'monospace', fontWeight: '700', color: '#0B3D91' }}>#{row._id.slice(-8).toUpperCase()}</span>
    },
    { 
      header: 'Claimant Details', 
      accessor: 'claimantName',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{row.claimantName || row.victimName}</span>
          <span style={{ fontSize: '11px', color: '#6B7280' }}>{row.phone || row.mobile}</span>
        </div>
      )
    },
    { 
      header: 'Jurisdiction', 
      accessor: 'state',
      cell: (row) => <span style={{ fontSize: '12px', fontWeight: '600', color: '#4B5563' }}>{row.district || "Central"}, {row.state}</span>
    },
    { 
      header: 'Claim Amount', 
      accessor: 'authorizedAmount',
      cell: (row) => <span style={{ fontSize: '13px', fontWeight: '800', color: '#0F172A' }}>₹{Number(row.authorizedAmount || 0).toLocaleString('en-IN')}</span>
    },
    { 
      header: 'Audit Status', 
      accessor: 'status',
      cell: (row) => <StatusBadge status={row.status} />
    },
    { 
      header: 'Actions', 
      accessor: 'actions',
      className: 'text-right',
      cell: (row) => (
        <button 
          onClick={() => setActiveDossier(row)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: '#F0F4FF', border: '1px solid #BFDBFE', borderRadius: '8px', fontSize: '12px', fontWeight: '700', color: '#0B3D91', cursor: 'pointer' }}
        >
          Review Claim <ChevronRight size={14} />
        </button>
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Page Heading */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A' }}>Claims Directory</h2>
          <p style={{ fontSize: '12px', color: '#64748B', marginTop: '4px' }}>Review, audit, approve, or reject accident compensation requests</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', background: 'white', border: '1px solid #E2E8F0', padding: '10px 20px', borderRadius: '10px', fontSize: '13px' }}>
          <div>
            Total claims: <strong style={{ color: '#0F172A' }}>{filteredClaims.length}</strong>
          </div>
          <div style={{ borderLeft: '1px solid #E2E8F0', paddingLeft: '12px' }}>
            Pending review: <strong style={{ color: '#EA580C' }}>{filteredClaims.filter(c => c.status === 'Pending').length}</strong>
          </div>
        </div>
      </div>

      {/* Filters and search */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <Search size={15} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            placeholder="Search by Claimant Name or ID..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px 12px 10px 36px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
          />
        </div>
        
        <select value={selectedStatus} onChange={e => setSelectedStatus(e.target.value)}
          style={{ padding: '10px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending Review</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Data Table */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <DataTable columns={columns} data={filteredClaims} isLoading={isLoading} />
      </div>

      {/* Review Modal Drawer */}
      <AnimatePresence>
        {activeDossier && (
          <ClaimReview 
            dossier={activeDossier} 
            onClose={() => setActiveDossier(null)} 
            onUpdateStatus={handleUpdateStatus} 
          />
        )}
      </AnimatePresence>

    </div>
  );
};

export default AdminClaimsFullTable;
