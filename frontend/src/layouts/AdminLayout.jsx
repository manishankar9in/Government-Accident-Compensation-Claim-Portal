import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, LayoutDashboard, FileText, Briefcase, 
  Settings, LogOut, Menu, X, User, ChevronRight,
  BarChart3, Users, History, Bell, ClipboardList,
  AlertCircle, TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../hooks/useAuth';

const AdminLayout = ({ children }) => {
  const { user, profile, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin-login');
  };

  const menuGroups = [
    {
      label: 'Overview',
      items: [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
      ]
    },
    {
      label: 'Claims Management',
      items: [
        { label: 'All Claims', icon: FileText, path: '/admin/claims' },
      ]
    },
    {
      label: 'Administration',
      items: [
        { label: 'Schemes', icon: Briefcase, path: '/admin/schemes' },
        ...(profile?.role === 'admin' ? [
          { label: 'Users', icon: Users, path: '/admin/users' },
          { label: 'Reports', icon: BarChart3, path: '/admin/reports' },
          { label: 'Audit Logs', icon: History, path: '/admin/logs' },
          { label: 'Settings', icon: Settings, path: '/admin/settings' }
        ] : [])
      ]
    }
  ];

  const isActive = (path) => pathname === path || (path !== '/admin/dashboard' && pathname.startsWith(path));

  const SidebarContent = () => (
    <>
      {/* Logo Area */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #1A73E8, #0B3D91)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <ShieldCheck size={18} color="white" />
          </div>
          <div className="sidebar-title-container">
            <div style={{ fontSize: '13px', fontWeight: '800', color: 'white', lineHeight: '1.1', whiteSpace: 'nowrap' }}>Officer Portal</div>
            <div style={{ fontSize: '10px', color: '#64748B', fontWeight: '600', letterSpacing: '0.05em', marginTop: '2px' }}>OFFICER CORPS</div>
          </div>
        </Link>
      </div>

      {/* Menu Groups */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 12px' }} className="custom-scrollbar">
        {menuGroups.map((group) => (
          <div key={group.label} style={{ marginBottom: '24px' }} className="menu-group-container">
            <div style={{ fontSize: '10px', fontWeight: '700', color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 12px', marginBottom: '8px' }} className="menu-group-label">
              {group.label}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {group.items.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.label + item.path}
                    to={item.path}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      background: active ? 'linear-gradient(135deg, rgba(26,115,232,0.15), rgba(11,61,145,0.1))' : 'transparent',
                      color: active ? '#93C5FD' : '#94A3B8',
                      border: active ? '1px solid rgba(147,197,253,0.2)' : '1px solid transparent',
                      transition: 'all 0.15s ease',
                      justifyContent: isSidebarOpen ? 'flex-start' : 'center'
                    }}
                    className="sidebar-menu-link"
                    onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'white'; }}}
                    onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94A3B8'; }}}
                    title={!isSidebarOpen ? item.label : ''}
                  >
                    <item.icon size={17} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', fontWeight: active ? '700' : '500', whiteSpace: 'nowrap' }} className="sidebar-menu-text">
                      {item.label}
                    </span>
                    {active && <ChevronRight size={14} style={{ marginLeft: 'auto', opacity: 0.6 }} className="sidebar-menu-chevron" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Officer Info & Logout */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ padding: '12px', background: 'rgba(26,115,232,0.08)', borderRadius: '10px', border: '1px solid rgba(26,115,232,0.15)', marginBottom: '8px' }} className="sidebar-profile-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', background: '#1E40AF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <User size={14} color="#93C5FD" />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {profile?.name || 'Government Officer'}
              </div>
              <div style={{ fontSize: '10px', color: '#64748B', fontWeight: '600' }}>
                {profile?.role === 'admin' ? 'Super Admin' : `${profile?.state || 'State'} Officer`}
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '10px 12px',
            borderRadius: '10px', background: 'none', border: 'none',
            color: '#94A3B8', fontSize: '13px', fontWeight: '600',
            cursor: 'pointer', width: '100%',
            transition: 'all 0.15s ease',
            justifyContent: isSidebarOpen ? 'flex-start' : 'center'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.1)'; e.currentTarget.style.color = '#FCA5A5'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94A3B8'; }}
        >
          <LogOut size={17} style={{ flexShrink: 0 }} />
          <span className="sidebar-logout-text">Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', display: 'flex', flexDirection: 'row', width: '100%', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Permanent Desktop Sidebar */}
      <aside 
        style={{
          width: isSidebarOpen ? '260px' : '76px',
          background: 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)',
          flexShrink: 0,
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column',
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden'
        }}
        className={isSidebarOpen ? "hidden md:flex" : "hidden md:flex collapsed"}
      >
        <SidebarContent />
      </aside>

      {/* Slide-out Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', zIndex: 90 }}
            />
            <motion.aside
              initial={{ x: -280 }} 
              animate={{ x: 0 }} 
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.25 }}
              style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: '280px', background: 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)', zIndex: 100, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div 
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          minHeight: '100vh'
        }}
      >
        {/* Universal Top Header */}
        <header style={{
          background: 'white',
          borderBottom: '1px solid #E2E8F0',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          position: 'sticky',
          top: 0,
          zIndex: 40,
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Desktop toggle button */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              style={{ width: '36px', height: '36px', border: '1px solid #E2E8F0', borderRadius: '8px', background: '#F8FAFC', cursor: 'pointer', color: '#374151' }}
              className="hidden md:inline-flex items-center justify-center"
            >
              {isSidebarOpen ? <X size={16} /> : <Menu size={16} />}
            </button>

            {/* Mobile menu trigger button */}
            <button
              onClick={() => setIsMobileOpen(true)}
              style={{ width: '36px', height: '36px', border: '1px solid #E2E8F0', borderRadius: '8px', background: '#F8FAFC', cursor: 'pointer', color: '#374151' }}
              className="inline-flex md:hidden items-center justify-center"
            >
              <Menu size={16} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 12px', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '100px' }}>
              <div style={{ width: '7px', height: '7px', background: '#16A34A', borderRadius: '50%' }} className="animate-pulse" />
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#15803D', letterSpacing: '0.03em' }}>OFFICER NODE ACTIVE</span>
            </div>
          </div>

          {/* User badge info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{profile?.name || 'Government Officer'}</div>
              <div style={{ fontSize: '10px', color: '#64748B', fontWeight: '600', letterSpacing: '0.04em' }}>
                {profile?.role === 'admin' ? 'SUPER ADMINISTRATOR' : `${profile?.state?.toUpperCase() || 'STATE'} OFFICER`}
              </div>
            </div>
            <div style={{ width: '36px', height: '36px', background: '#0B3D91', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <User size={16} color="white" />
            </div>
          </div>
        </header>

        {/* Single Page Content Body */}
        <main style={{ flex: 1, padding: '28px', width: '100%', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}>
          {/* Decorative Background Glows */}
          <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(30,64,175,0.06) 0%, rgba(255,255,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />
          <div style={{ position: 'absolute', bottom: '10%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(22,163,74,0.05) 0%, rgba(255,255,255,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            {children}
          </div>
        </main>
      </div>

    </div>
  );
};

export default AdminLayout;
