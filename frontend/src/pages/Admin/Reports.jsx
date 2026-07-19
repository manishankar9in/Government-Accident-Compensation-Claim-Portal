import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileDown, Filter, Calendar, MapPin, Download, CheckCircle, 
  Clock, ShieldAlert, BarChart3, ChevronRight, Activity, FileSpreadsheet
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../../hooks/useAuth';
import useClaims from '../../hooks/useClaims';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';

const Reports = () => {
  const { user } = useAuth();
  const { claims, isLoading, fetchAllClaims } = useClaims();
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterDate, setFilterDate] = useState('All');

  useEffect(() => {
    fetchAllClaims();
  }, [fetchAllClaims]);

  const filteredClaims = claims.filter(c => {
    let match = true;
    if (filterRegion !== 'All' && c.state !== filterRegion) match = false;
    if (filterStatus !== 'All' && c.status !== filterStatus) match = false;
    return match;
  });

  const generateCSV = () => {
    const headers = ['Claim ID', 'Claimant Name', 'Accident Type', 'State', 'District', 'Status', 'Claim Amount'];
    
    const rows = filteredClaims.map(c => [
       c._id,
       `"${c.claimantName || ''}"`,
       `"${c.accidentType || ''}"`,
       `"${c.state || ''}"`,
       `"${c.district || ''}"`,
       `"${c.status || ''}"`,
       c.authorizedAmount || 0
    ]);

    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Gov_Claims_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
          <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{row.claimantName}</span>
          <span style={{ fontSize: '11px', color: '#6B7280' }}>{row.phone || row.mobile}</span>
        </div>
      )
    },
    { 
      header: 'Regional Unit', 
      accessor: 'state',
      cell: (row) => <span style={{ fontSize: '12px', fontWeight: '600', color: '#4B5563' }}>{row.district || "Central"}, {row.state}</span>
    },
    { 
      header: 'Status', 
      accessor: 'status',
      cell: (row) => <StatusBadge status={row.status} />
    },
    { 
      header: 'Claim Amount', 
      accessor: 'authorizedAmount',
      className: 'text-right',
      cell: (row) => <span style={{ fontSize: '13px', fontWeight: '800', color: '#16A34A' }}>₹{Number(row.authorizedAmount || 0).toLocaleString('en-IN')}</span>
    }
  ];

  const states = ['All', ...new Set(claims.map(c => c.state).filter(Boolean))];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Header card */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>Reports & Analytics Ledger</h2>
          <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>Export claimant database records for audits and reviews</p>
        </div>
        <button onClick={generateCSV} disabled={filteredClaims.length === 0}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: '#16A34A', color: 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', opacity: filteredClaims.length === 0 ? 0.6 : 1 }}
        >
          <FileSpreadsheet size={16} /> Export Data to CSV
        </button>
      </div>

      {/* Filter and settings */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0F172A', fontSize: '13px', fontWeight: '700', width: '100%', borderBottom: '1px solid #F1F3F4', paddingBottom: '10px', marginBottom: '4px' }}>
          <Filter size={15} color="#0B3D91" /> Filter Parameters
        </div>
        
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#6B7280', marginBottom: '6px', textTransform: 'uppercase' }}>State / Jurisdiction</label>
            <select value={filterRegion} onChange={e => setFilterRegion(e.target.value)}
              style={{ padding: '8px 12px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', background: '#F8FAFC', cursor: 'pointer' }}
            >
              {states.map(s => <option key={s} value={s}>{s === 'All' ? 'All States' : s}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#6B7280', marginBottom: '6px', textTransform: 'uppercase' }}>Audit Status</label>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              style={{ padding: '8px 12px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', background: '#F8FAFC', cursor: 'pointer' }}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending Audit</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#6B7280', marginBottom: '6px', textTransform: 'uppercase' }}>Filing Period</label>
            <select value={filterDate} onChange={e => setFilterDate(e.target.value)}
              style={{ padding: '8px 12px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', background: '#F8FAFC', cursor: 'pointer' }}
            >
              <option value="All">All Time</option>
              <option value="ThisMonth">Current Month</option>
              <option value="LastQuarter">Last Quarter</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid count and preview */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A' }}>Data Ledger Preview</h3>
          <span style={{ fontSize: '12px', color: '#6B7280' }}>
            Found <strong style={{ color: '#0F172A' }}>{filteredClaims.length}</strong> matching records
          </span>
        </div>

        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <DataTable 
            columns={columns} 
            data={filteredClaims} 
            isLoading={isLoading} 
            emptyMessage="No claim entries matched your filters."
          />
        </div>
      </div>

    </div>
  );
};

export default Reports;
