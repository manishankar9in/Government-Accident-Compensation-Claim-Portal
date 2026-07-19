import React, { useEffect, useState } from 'react';
import { 
  Users as UsersIcon, Search, Mail, Phone, 
  MapPin, Calendar, Clock, ShieldCheck, 
  ChevronRight, ArrowRightCircle, CheckCircle2,
  Trash2, UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '../../services/authService';
import Button from '../../components/common/Button';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await authService.getAllUsers();
        setUsers(data.users || []);
      } catch (err) {
        console.error("Failed to fetch user nodes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => {
    const name = u.name || '';
    const email = u.email || '';
    return name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const columns = [
    { 
      header: 'Stakeholder Name', 
      accessor: 'name',
      cell: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', background: '#F0F4FF', color: '#0B3D91', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <UserCheck size={18} />
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{row.name}</div>
            <div style={{ fontSize: '11px', color: '#6B7280' }}>{row.email}</div>
          </div>
        </div>
      )
    },
    { 
      header: 'Phone Number', 
      accessor: 'phone',
      cell: (row) => <span style={{ fontSize: '12px', fontWeight: '600', color: '#4B5563' }}>{row.phone || row.mobile || "N/A"}</span>
    },
    { 
      header: 'Regional Unit', 
      accessor: 'state',
      cell: (row) => <span style={{ fontSize: '12px', fontWeight: '600', color: '#4B5563', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><MapPin size={12} color="#16A34A" /> {row.state || "HQ"}</span>
    },
    { 
      header: 'Registration Date', 
      accessor: 'createdAt',
      cell: (row) => <span style={{ fontSize: '12px', fontWeight: '600', color: '#6B7280' }}>{new Date(row.createdAt).toLocaleDateString('en-IN')}</span>
    },
    { 
      header: 'Actions', 
      accessor: 'actions',
      className: 'text-right',
      cell: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
          <button style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '6px', color: '#6B7280' }} title="Send Notification"><Mail size={15} /></button>
          <button style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '6px', color: '#DC2626' }} title="Remove User"><Trash2 size={15} /></button>
        </div>
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Header card */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>Stakeholder Directory</h2>
          <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>Unified directory of citizens and registered legal claimants</p>
        </div>
        <div style={{ padding: '10px 20px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', fontSize: '13px' }}>
          Total Users: <strong style={{ color: '#0B3D91' }}>{users.length}</strong>
        </div>
      </div>

      {/* Search Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '360px' }}>
          <Search size={15} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px 12px 10px 36px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: 'white', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
          />
        </div>
      </div>

      {/* Data Table */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <DataTable columns={columns} data={filteredUsers} isLoading={loading} />
      </div>

      {/* Privacy Guarantee footer */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', background: '#E6F4EA', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={20} color="#16A34A" />
          </div>
          <div>
            <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#0F172A' }}>Nodal Privacy compliance</h4>
            <p style={{ fontSize: '11px', color: '#6B7280' }}>All citizen registration profiles are encrypted and stored in full compliance with the Digital Personal Data Protection Act.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminUsers;
