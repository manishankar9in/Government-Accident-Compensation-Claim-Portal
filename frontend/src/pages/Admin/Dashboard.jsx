import React, { useEffect, useState } from 'react';
import { 
  Users, FileText, CheckCircle, XCircle, Clock, ShieldCheck, 
  MapPin, LogOut, Search, Activity, Briefcase, ChevronRight, 
  IndianRupee, Filter, Calendar, Landmark
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import useAuth from '../../hooks/useAuth';
import useClaims from '../../hooks/useClaims';
import { claimService } from '../../services/claimService';
import { schemeService } from '../../services/schemeService';
import { authService } from '../../services/authService';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import ClaimReview from './ClaimReview';

const AdminDashboard = () => {
  const { logout, profile } = useAuth();
  const navigate = useNavigate();
  const { claims, setClaims, isLoading: claimsLoading, fetchAllClaims } = useClaims();
  
  const [selectedState, setSelectedState] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [activeDossier, setActiveDossier] = useState(null);
  
  // Custom dashboard statistics counts
  const [counts, setCounts] = useState({
    users: 0,
    schemes: 0
  });

  useEffect(() => {
    fetchAllClaims();
  }, [fetchAllClaims]);

  // Load User and Scheme stats
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const schemeRes = await schemeService.getAllSchemes();
        const userRes = await authService.getAllUsers();
        
        let filteredSchemesCount = schemeRes.schemes?.length || 0;
        // Filter schemes if state officer
        if (profile?.role === 'officer' && profile?.state) {
          filteredSchemesCount = (schemeRes.schemes || []).filter(s => 
            s.state?.toLowerCase() === 'central' || 
            s.state?.toLowerCase() === 'all india' || 
            s.state?.toLowerCase() === profile.state.toLowerCase()
          ).length;
        }

        let filteredUsersCount = userRes.users?.length || 0;
        if (profile?.role === 'officer' && profile?.state) {
          filteredUsersCount = (userRes.users || []).filter(u => 
            u.state?.toLowerCase() === profile.state.toLowerCase()
          ).length;
        }

        setCounts({
          schemes: filteredSchemesCount,
          users: filteredUsersCount
        });
      } catch (err) {
        console.error("Dashboard counts sync error:", err);
      }
    };
    fetchCounts();
  }, [profile]);

  const handleUpdateStatus = async (id, status, remark) => {
    try {
      const data = await claimService.updateClaimStatus(id, { status, adminRemarks: remark });
      if (data.success || data.claim) {
        setClaims(claims.map(c => c._id === id ? { ...c, status, adminRemarks: remark } : c));
        setActiveDossier(null);
      }
    } catch (err) {
      console.error("Status Sync Failure:", err);
    }
  };

  // State & District filters
  const filteredClaims = claims.filter(c => {
    const isOfficer = profile?.role === 'officer';
    const activeState = profile?.state;
    if (isOfficer && activeState) {
      if (c.state?.toLowerCase() !== activeState.toLowerCase()) {
        return false;
      }
    }
    const matchesState = selectedState === 'All' || c.state === selectedState;
    const searchLower = selectedDistrict.toLowerCase();
    const matchesDistrict = !selectedDistrict || 
      (c.district || '').toLowerCase().includes(searchLower) ||
      (c.state || '').toLowerCase().includes(searchLower) ||
      (c.address || '').toLowerCase().includes(searchLower) ||
      (c.claimantName || '').toLowerCase().includes(searchLower) ||
      (c.deceasedName || '').toLowerCase().includes(searchLower) ||
      (c.policeFirNumber || '').toLowerCase().includes(searchLower) ||
      (c.accidentLocation || '').toLowerCase().includes(searchLower);
    return matchesState && matchesDistrict;
  });

  // Dynamic States list from claims
  const availableStates = profile?.role === 'officer'
    ? [profile?.state].filter(Boolean)
    : ['All', ...new Set(claims.map(c => c.state).filter(Boolean))];

  // Real-time statistics based on loaded claims
  const totalClaims = filteredClaims.length;
  const pendingClaims = filteredClaims.filter(c => c.status === 'Pending').length;
  const approvedClaims = filteredClaims.filter(c => c.status === 'Approved').length;
  const rejectedClaims = filteredClaims.filter(c => c.status === 'Rejected').length;

  const columns = [
    { 
      header: 'Claim ID', 
      accessor: '_id',
      cell: (row) => <span style={{ 
        fontFamily: 'monospace', 
        fontWeight: '700', 
        color: '#1D4ED8' 
      }}>#{row._id.slice(-8).toUpperCase()}</span>
    },
    { 
      header: 'Claimant Info', 
      accessor: 'claimantName',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ 
            fontSize: '14px', 
            fontWeight: '700', 
            color: '#111827' 
          }}>{row.claimantName}</span>
          <span style={{ 
            fontSize: '12px', 
            color: '#4B5563' 
          }}>{row.phone}</span>
        </div>
      )
    },
    { 
      header: 'Accident Category', 
      accessor: 'accidentType',
      cell: (row) => <span style={{ 
        fontSize: '12px', 
        fontWeight: '600', 
        color: '#1F2937' 
      }}>{row.accidentType}</span>
    },
    { 
      header: 'Jurisdiction', 
      accessor: 'district',
      cell: (row) => <span style={{ 
        fontSize: '12px', 
        fontWeight: '600', 
        color: '#374151' 
      }}>{row.district || "Central"}, {row.state}</span>
    },
    { 
      header: 'Status', 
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
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '4px', 
            padding: '4px 12px', 
            background: '#DBEAFE', 
            border: '1px solid #93C5FD', 
            borderRadius: '12px', 
            fontSize: '12px', 
            fontWeight: '700', 
            color: '#1D4ED8', 
            cursor: 'pointer',
            transition: 'all 0.2s',
            fontFamily: 'inherit'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#BFDBFE';
            e.currentTarget.style.transform = 'scale(1.02)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#DBEAFE';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Review <ChevronRight size={14} />
        </button>
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Page Heading */}
      <div>
        <h2 style={{ 
          fontSize: '20px', 
          fontWeight: '800', 
          color: '#111827' 
        }}>
          {profile?.role === 'officer' ? `${profile.state} Officer Dashboard` : 'National Admin Dashboard'}
        </h2>
        <p style={{ 
          fontSize: '12px', 
          color: '#4B5563', 
          marginTop: '4px' 
        }}>
          Manage ex-gratia compensation claims and user registries for {profile?.role === 'officer' ? profile.state : 'all states'}.
        </p>
      </div>

      {/* Stats Matrix (Total Claims, Pending, Active Schemes, Registered Users) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {[
          { title: 'Total Claims (Clients)', value: totalClaims, icon: FileText, color: '#2563EB', bg: '#DBEAFE' },
          { title: 'Pending Audit Review', value: pendingClaims, icon: Clock, color: '#EA580C', bg: '#FFEDD5' },
          { title: 'Registered Citizens (Users)', value: counts.users, icon: Users, color: '#7C3AED', bg: '#EDE9FE' },
          { title: 'Active Schemes Available', value: counts.schemes, icon: Briefcase, color: '#16A34A', bg: '#DCFCE7' }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} style={{ 
              background: 'white', 
              border: '1px solid #E5E7EB', 
              padding: '16px 20px', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' 
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '12px', 
                background: stat.bg, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                flexShrink: 0 
              }}>
                <Icon size={20} color={stat.color} />
              </div>
              <div>
                <span style={{ 
                  fontSize: '12px', 
                  color: '#6B7280', 
                  fontWeight: '700', 
                  textTransform: 'uppercase', 
                  display: 'block', 
                  letterSpacing: '0.04em' 
                }}>{stat.title}</span>
                <span style={{ 
                  fontSize: '24px', 
                  fontWeight: '800', 
                  color: '#111827', 
                  marginTop: '0', 
                  display: 'block' 
                }}>{stat.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Claims Ledger (Simplified without Graph) */}
      <div style={{ 
        background: 'white', 
        border: '1px solid #E5E7EB', 
        padding: '24px', 
        borderRadius: '16px', 
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px' 
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <h3 style={{ 
              fontSize: '16px', 
              fontWeight: '800', 
              color: '#111827' 
            }}>Recent Claims Ledger</h3>
            <p style={{ 
              fontSize: '12px', 
              color: '#4B5563', 
              marginTop: '0' 
            }}>Latest ex-gratia compensation submissions awaiting audit</p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <select 
              value={selectedState} 
              onChange={e => setSelectedState(e.target.value)}
              disabled={profile?.role === 'officer'}
              style={{ 
                padding: '8px 12px', 
                border: '1px solid #E5E7EB', 
                borderRadius: '12px', 
                fontSize: '12px', 
                color: '#111827', 
                outline: 'none', 
                background: '#F9FAFB', 
                cursor: 'pointer',
                transition: 'border-color 0.15s, box-shadow 0.15s'
              }}
              onFocus={e => {
                e.target.style.borderColor = '#2563EB';
                e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
              }}
              onBlur={e => {
                e.target.style.borderColor = '#E5E7EB';
                e.target.style.boxShadow = 'none';
              }}
            >
              {availableStates.map(state => (
                <option key={state} value={state}>{state === 'All' ? 'All States' : state}</option>
              ))}
            </select>

            <input
              placeholder="Search by name, address, or FIR..."
              value={selectedDistrict}
              onChange={e => setSelectedDistrict(e.target.value)}
              style={{ 
                padding: '8px 12px', 
                border: '1px solid #E5E7EB', 
                borderRadius: '12px', 
                fontSize: '12px', 
                color: '#111827', 
                outline: 'none', 
                background: '#F9FAFB', 
                width: '240px',
                transition: 'border-color 0.15s, box-shadow 0.15s'
              }}
              onFocus={e => {
                e.target.style.borderColor = '#2563EB';
                e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
              }}
              onBlur={e => {
                e.target.style.borderColor = '#E5E7EB';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
        </div>

        <div style={{ borderTop: '1px solid #F3F4F6', paddingTop: '8px' }}>
          <DataTable 
            columns={columns} 
            data={filteredClaims} 
            isLoading={claimsLoading} 
            emptyMessage="No claims matched the filter criteria."
          />
        </div>
      </div>

      {/* Claim Review Modal */}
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

export default AdminDashboard;
