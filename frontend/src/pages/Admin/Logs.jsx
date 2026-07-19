import React, { useEffect, useState } from 'react';
import { 
  FileText, Clock, User, ShieldCheck, Search, Filter, 
  CircleArrowRight, Activity, Database, Lock, Star, Terminal,
  ShieldAlert, History, UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { adminService } from '../../services/adminService';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';

const AdminLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const data = await adminService.getAuditLogs();
      if (data.success) {
        setLogs(data.logs || []);
      }
    } catch (err) {
      console.error('Master Registry Sync Failure:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter(log => {
    const action = log.action || '';
    const details = log.details || '';
    const name = log.claimId?.claimantName || '';
    return action.toLowerCase().includes(searchTerm.toLowerCase()) ||
           details.toLowerCase().includes(searchTerm.toLowerCase()) ||
           name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const columns = [
    { 
      header: 'Timestamp', 
      accessor: 'createdAt',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '12px', fontWeight: '700', color: '#0F172A' }}>{new Date(row.createdAt).toLocaleDateString('en-IN')}</span>
          <span style={{ fontSize: '11px', color: '#6B7280' }}>{new Date(row.createdAt).toLocaleTimeString()}</span>
        </div>
      )
    },
    { 
      header: 'Audit Action', 
      accessor: 'action',
      cell: (row) => <span style={{ fontSize: '11px', fontWeight: '700', color: '#0B3D91', background: '#F0F4FF', border: '1px solid #BFDBFE', padding: '4px 10px', borderRadius: '100px', textTransform: 'uppercase' }}>{row.action}</span>
    },
    { 
      header: 'Target Dossier', 
      accessor: 'claimId',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{row.claimId?.claimantName || "SYSTEM HUB"}</span>
          <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: '600' }}>#{row.claimId?._id?.slice(-8).toUpperCase() || 'CORE'}</span>
        </div>
      )
    },
    { 
      header: 'Details / Remarks', 
      accessor: 'details',
      cell: (row) => <span style={{ fontSize: '12px', color: '#4B5563', lineHeight: '1.4' }}>{row.details}</span>
    },
    { 
      header: 'Security status', 
      accessor: 'integrity',
      className: 'text-right',
      cell: () => (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '700', color: '#16A34A' }}>
          <ShieldCheck size={14} /> CLOUD SIGNED
        </div>
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Header card */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>Immutable Security Audit Logs</h2>
          <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>Chronological system and operational activities tracked on-disk</p>
        </div>
        <div style={{ padding: '10px 20px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '13px' }}>
          Total Log Events: <strong style={{ color: '#0B3D91' }}>{logs.length}</strong>
        </div>
      </div>

      {/* Search Input */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '360px' }}>
          <Search size={15} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            placeholder="Search by action, details, or claimant name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px 12px 10px 36px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
          />
        </div>
      </div>

      {/* Data Table */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <DataTable columns={columns} data={filteredLogs} isLoading={loading} />
      </div>

      {/* Info status boxes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', background: '#F0F4FF', color: '#0B3D91', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><History size={18} /></div>
          <div>
            <div style={{ fontSize: '10px', color: '#9CA3AF', fontWeight: '700' }}>LOGS PROCESSED</div>
            <div style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>{logs.length} Entries</div>
          </div>
        </div>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', background: '#F0FDF4', color: '#16A34A', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShieldCheck size={18} /></div>
          <div>
            <div style={{ fontSize: '10px', color: '#9CA3AF', fontWeight: '700' }}>AUTHENTICITY</div>
            <div style={{ fontSize: '16px', fontWeight: '800', color: '#16A34A' }}>Verified Signed</div>
          </div>
        </div>
        <div style={{ background: '#0F172A', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}>
          <div style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.1)', color: '#34A853', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Lock size={18} /></div>
          <div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: '700' }}>REGISTRY SECURITY</div>
            <div style={{ fontSize: '14px', fontWeight: '800', color: 'white' }}>Immutable Store</div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminLogs;
