import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, Menu, X, Bell, User, LogOut, 
  FileText, Home, ChevronDown, Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../hooks/useAuth';

const CitizenLayout = ({ children }) => {
  const { profile, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'My Claims', path: '/citizen/my-claims', icon: FileText },
    { label: 'Submit Claim', path: '/citizen/submit-claim', icon: FileText },
    { label: 'Notifications', path: '/citizen/notifications', icon: Bell },
    { label: 'My Profile', path: '/citizen/profile', icon: User },
  ];

  const isActive = (path) => pathname === path;

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', fontFamily: "'Inter', sans-serif", display: 'flex', flexDirection: 'column' }}>
      
      {/* Government Stripe */}
      <div style={{ display: 'flex', height: '3px' }}>
        <div style={{ flex: 1, background: '#0B3D91' }} />
        <div style={{ flex: 1, background: '#1A73E8' }} />
        <div style={{ flex: 1, background: '#16A34A' }} />
        <div style={{ flex: 1, background: '#FBBC05' }} />
        <div style={{ flex: 1, background: '#EA4335' }} />
      </div>

      {/* Citizen Navbar */}
      <nav style={{ background: 'white', borderBottom: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ width: '100%', padding: '0 1.5rem', display: 'flex', alignItems: 'center', height: '60px', gap: '20px' }}>
          
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={18} color="white" />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '800', color: '#0B3D91' }}>GovRelief</div>
              <div style={{ fontSize: '9px', color: '#6B7280', fontWeight: '600', letterSpacing: '0.05em' }}>CITIZEN PORTAL</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flex: 1 }} className="hide-mobile">
            {navLinks.map(link => (
              <Link key={link.path + link.label} to={link.path}
                style={{
                  padding: '7px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: isActive(link.path) ? '700' : '500',
                  color: isActive(link.path) ? '#0B3D91' : '#4B5563',
                  background: isActive(link.path) ? '#EFF6FF' : 'transparent', textDecoration: 'none'
                }}
              >{link.label}</Link>
            ))}
          </div>

          {/* Profile */}
          <div style={{ position: 'relative', marginLeft: 'auto', flexShrink: 0 }}>
            <button onClick={() => setProfileOpen(!profileOpen)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: '#F0F4FF', border: '1px solid #BFDBFE', borderRadius: '100px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#0B3D91' }}
            >
              <div style={{ width: '26px', height: '26px', background: '#0B3D91', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={13} color="white" />
              </div>
              <span className="hide-mobile">
                {profile?.role === 'admin' ? 'Admin' : profile?.role === 'officer' ? `${profile?.state || 'State'} Officer` : (profile?.name?.split(' ')[0] || 'Citizen')}
              </span>
              <ChevronDown size={13} />
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                  style={{ position: 'absolute', top: '110%', right: 0, background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', width: '220px', padding: '8px', zIndex: 200 }}
                >
                  <div style={{ padding: '12px 12px 8px', borderBottom: '1px solid #F1F3F4', marginBottom: '8px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>
                      {profile?.role === 'admin' ? 'System Admin' : profile?.role === 'officer' ? `${profile?.state} State Officer` : profile?.name}
                    </div>
                    <div style={{ fontSize: '11px', color: '#6B7280' }}>{profile?.email}</div>
                  </div>
                  {profile?.role === 'admin' || profile?.role === 'officer' ? (
                    <>
                      <Link to="/admin/dashboard" onClick={() => setProfileOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', color: '#374151', fontSize: '13px', fontWeight: '500' }}>
                        <FileText size={14} /> Officer Dashboard
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/" onClick={() => setProfileOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', color: '#374151', fontSize: '13px', fontWeight: '500' }}>
                        <Home size={14} /> Go to Home
                      </Link>
                      <Link to="/citizen/profile" onClick={() => setProfileOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', color: '#374151', fontSize: '13px', fontWeight: '500' }}>
                        <Settings size={14} /> Profile Settings
                      </Link>
                    </>
                  )}
                  <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', background: 'none', border: 'none', color: '#DC2626', fontSize: '13px', fontWeight: '600', cursor: 'pointer', width: '100%', marginTop: '4px', borderTop: '1px solid #F1F3F4' }}>
                    <LogOut size={14} /> Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="show-mobile-only"
            style={{ background: 'none', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: '#374151' }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              style={{ borderTop: '1px solid #E2E8F0', overflow: 'hidden' }}
            >
              <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navLinks.map(link => (
                  <Link key={link.path + link.label} to={link.path} onClick={() => setMobileOpen(false)}
                    style={{ padding: '11px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: isActive(link.path) ? '#0B3D91' : '#374151', background: isActive(link.path) ? '#EFF6FF' : 'transparent', textDecoration: 'none' }}
                  >{link.label}</Link>
                ))}
                <button onClick={handleLogout} style={{ padding: '11px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#DC2626', background: '#FEF2F2', border: 'none', cursor: 'pointer', textAlign: 'left', marginTop: '8px' }}>
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main style={{ flex: 1, width: '100%', padding: '28px 1.5rem' }}>
        {children}
      </main>

      <footer style={{ background: '#0F172A', color: '#64748B', padding: '20px', textAlign: 'center', fontSize: '12px' }}>
        © {new Date().getFullYear()} GovRelief — Government of India | Helpline: 1800-11-4555
      </footer>
    </div>
  );
};

export default CitizenLayout;
