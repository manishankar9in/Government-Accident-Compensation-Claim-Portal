import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, Menu, X, ChevronDown, Phone, Mail,
  LogIn, UserPlus, User, LogOut, Bell, FileText, Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../hooks/useAuth';

const PublicLayout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, profile, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Scheme', path: '/about' },
    { label: 'Schemes', path: '/schemes' },
    { label: 'Submit Claim', path: '/citizen/submit-claim' },
    { label: 'Contact Support', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  const isAuthPage = ['/login', '/register', '/admin-login', '/forgot-password'].includes(pathname);

  if (isAuthPage) {
    return (
      <div className="auth-shell" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif", background: 'linear-gradient(160deg, #F0F4FF 0%, #F8FAFC 50%, #FFFFFF 100%)' }}>
        <div className="gov-stripe" />
        <header style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(11,61,145,0.25)' }}>
              <ShieldCheck size={18} color="white" />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '800', color: '#0B3D91', lineHeight: 1.1 }}>GovRelief</div>
              <div style={{ fontSize: '9px', fontWeight: '700', color: '#64748B', letterSpacing: '0.06em' }}>ACCIDENT CLAIM PORTAL</div>
            </div>
          </Link>
          <Link to="/" style={{ fontSize: '13px', fontWeight: '600', color: '#64748B', textDecoration: 'none' }}>← Back to Home</Link>
        </header>
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif", backgroundColor: '#F8FAFC' }}>
      
      {/* Top Government Stripe */}
      <div style={{ display: 'flex', height: '4px' }}>
        <div style={{ flex: 1, background: '#0B3D91' }} />
        <div style={{ flex: 1, background: '#1A73E8' }} />
        <div style={{ flex: 1, background: '#16A34A' }} />
        <div style={{ flex: 1, background: '#FBBC05' }} />
        <div style={{ flex: 1, background: '#EA4335' }} />
      </div>

      {/* Government Announcement Bar */}
      <div style={{ background: '#0B3D91', color: 'white', padding: '6px 0', textAlign: 'center', fontSize: '11px', fontWeight: '600', letterSpacing: '0.03em' }}>
        🇮🇳 &nbsp; Ministry of Road Transport & Highways — Official Accident Compensation Portal &nbsp; | &nbsp; Helpline: 1800-11-4555 (Toll Free)
      </div>

      {/* Main Navbar */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'white',
        borderBottom: '1px solid #E2E8F0',
        boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.08)' : '0 1px 3px rgba(0,0,0,0.04)',
        transition: 'box-shadow 0.2s ease'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1.5rem', display: 'flex', alignItems: 'center', height: '64px', gap: '24px' }}>
          
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(11,61,145,0.35)' }}>
              <ShieldCheck size={20} color="white" />
            </div>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '900', color: '#0B3D91', lineHeight: '1.1', letterSpacing: '-0.02em' }}>GovRelief</div>
              <div style={{ fontSize: '9px', fontWeight: '700', color: '#5F6368', letterSpacing: '0.07em', textTransform: 'uppercase' }}>National Accident Relief Network</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flex: 1, justifyContent: 'center' }} className="hidden md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: isActive(link.path) ? '700' : '500',
                  color: isActive(link.path) ? '#0B3D91' : '#374151',
                  background: isActive(link.path) ? '#EFF6FF' : 'transparent',
                  textDecoration: 'none',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={e => { if (!isActive(link.path)) { e.target.style.background = '#F8FAFC'; e.target.style.color = '#0B3D91'; }}}
                onMouseLeave={e => { if (!isActive(link.path)) { e.target.style.background = 'transparent'; e.target.style.color = '#374151'; }}}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            {pathname === '/admin-login' ? (
              <span style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: '800', color: '#EA580C', background: '#FFF7ED', border: '1px solid #FFD8A8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                🛡️ Secure Officer Console
              </span>
            ) : (
              <>
                {user && profile ? (
                  /* Logged In User Menu */
                  <div style={{ position: 'relative' }}>
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: '#F0F4FF', border: '1px solid #BFDBFE', borderRadius: '100px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#0B3D91' }}
                    >
                      <div style={{ width: '26px', height: '26px', background: '#0B3D91', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={14} color="white" />
                      </div>
                      <span className="hide-mobile">
                        {profile.role === 'admin' ? 'Admin' : profile.role === 'officer' ? `${profile.state || 'State'} Officer` : (profile.name?.split(' ')[0] || 'User')}
                      </span>
                      <ChevronDown size={14} />
                    </button>
                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.95 }}
                          style={{ position: 'absolute', top: '110%', right: 0, background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', width: '220px', padding: '8px', zIndex: 200 }}
                        >
                          <div style={{ padding: '12px 12px 8px', borderBottom: '1px solid #F1F3F4', marginBottom: '8px' }}>
                            <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>
                              {profile.role === 'admin' ? 'System Admin' : profile.role === 'officer' ? `${profile.state} State Officer` : profile.name}
                            </div>
                            <div style={{ fontSize: '11px', color: '#6B7280' }}>{profile.email}</div>
                          </div>
                          {profile.role === 'admin' || profile.role === 'officer' ? (
                            <>
                              <Link to="/admin/dashboard" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', color: '#374151', fontSize: '13px', fontWeight: '500' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >
                                <FileText size={14} /> Officer Dashboard
                              </Link>
                              <Link to="/admin/schemes" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', color: '#374151', fontSize: '13px', fontWeight: '500' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >
                                <Briefcase size={14} /> Manage Schemes
                              </Link>
                            </>
                          ) : (
                            <>
                              <Link to="/citizen/my-claims" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', color: '#374151', fontSize: '13px', fontWeight: '500' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >
                                <FileText size={14} /> My Claims
                              </Link>
                              <Link to="/citizen/notifications" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', color: '#374151', fontSize: '13px', fontWeight: '500' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >
                                <Bell size={14} /> Notifications
                              </Link>
                            </>
                          )}
                          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', background: 'none', border: 'none', color: '#DC2626', fontSize: '13px', fontWeight: '500', cursor: 'pointer', width: '100%', marginTop: '4px', borderTop: '1px solid #F1F3F4' }}
                            onMouseEnter={e => e.currentTarget.style.background = '#FEF2F2'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <LogOut size={14} /> Sign Out
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  /* Logged Out Auth Buttons */
                  <>
                    <Link to="/login" className="hide-mobile" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', color: '#0B3D91', textDecoration: 'none', border: '1px solid #BFDBFE', background: 'white' }}>
                      Sign In
                    </Link>
                    <Link to="/register" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', color: 'white', textDecoration: 'none', background: '#0B3D91' }}>
                      Register
                    </Link>
                  </>
                )}

                {/* Officer Login */}
                <Link to="/admin-login" className="hide-mobile" style={{ padding: '8px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: '700', color: '#EA580C', textDecoration: 'none', border: '1px solid #FDBA74', background: '#FFF7ED', letterSpacing: '0.02em' }}>
                  Officer Login
                </Link>
              </>
            )}

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ display: 'none', width: '38px', height: '38px', border: '1px solid #E2E8F0', borderRadius: '8px', alignItems: 'center', justifyContent: 'center', background: 'white', cursor: 'pointer', color: '#374151' }}
              className="show-mobile-only"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: 'white', borderBottom: '1px solid #E2E8F0', overflow: 'hidden', zIndex: 99, position: 'relative' }}
          >
            <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ padding: '12px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: isActive(link.path) ? '#0B3D91' : '#374151', background: isActive(link.path) ? '#EFF6FF' : 'transparent', textDecoration: 'none' }}
                >
                  {link.label}
                </Link>
              ))}
              <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #F1F3F4', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {user ? (
                  <>
                    <Link to="/citizen/my-claims" onClick={() => setIsMenuOpen(false)} style={{ padding: '12px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#0B3D91', background: '#EFF6FF', textDecoration: 'none' }}>My Claims</Link>
                    <button onClick={handleLogout} style={{ padding: '12px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#DC2626', background: '#FEF2F2', border: 'none', cursor: 'pointer', textAlign: 'left' }}>Sign Out</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsMenuOpen(false)} style={{ padding: '12px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#0B3D91', background: '#EFF6FF', textDecoration: 'none', textAlign: 'center' }}>Sign In</Link>
                    <Link to="/register" onClick={() => setIsMenuOpen(false)} style={{ padding: '12px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: 'white', background: '#0B3D91', textDecoration: 'none', textAlign: 'center' }}>Register</Link>
                  </>
                )}
                <Link to="/admin-login" onClick={() => setIsMenuOpen(false)} style={{ padding: '12px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#EA580C', background: '#FFF7ED', textDecoration: 'none', textAlign: 'center' }}>Officer Login</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        {children}
      </main>

      {/* Footer — hidden on auth routes via isAuthPage branch above */}
      <footer style={{ background: '#0F172A', color: '#94A3B8', paddingTop: '60px', paddingBottom: '40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1.5rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
            
            {/* Brand */}
            <div style={{ gridColumn: 'span 2' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldCheck size={20} color="white" />
                </div>
                <div>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: 'white', letterSpacing: '-0.02em' }}>GovRelief</div>
                  <div style={{ fontSize: '10px', fontWeight: '700', color: '#64748B', letterSpacing: '0.06em', textTransform: 'uppercase' }}>National Accident Relief Network</div>
                </div>
              </div>
              <p style={{ fontSize: '13px', lineHeight: '1.8', color: '#64748B', maxWidth: '340px' }}>
                Official national portal for accident ex-gratia compensation claims. Managed by the Ministry of Road Transport & Highways, Government of India.
              </p>
              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '600' }}>
                  <Phone size={13} color="#1A73E8" />
                  <span>Helpline: 1800-11-4555 (Toll Free, 24×7)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '600' }}>
                  <Mail size={13} color="#1A73E8" />
                  <span>support@rahatportal.gov.in</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'white', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About Scheme', path: '/about' },
                  { label: 'Submit Claim', path: '/citizen/submit-claim' },
                  { label: 'FAQ', path: '/faq' }
                ].map(link => (
                  <li key={link.path}>
                    <Link to={link.path} style={{ fontSize: '13px', color: '#94A3B8', textDecoration: 'none', fontWeight: '500' }}
                      onMouseEnter={e => e.target.style.color = '#1A73E8'}
                      onMouseLeave={e => e.target.style.color = '#94A3B8'}
                    >{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'white', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px' }}>Services</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { label: 'Citizen Registration', path: '/register' },
                  { label: 'Government Schemes', path: '/schemes' },
                  { label: 'Contact Support', path: '/contact' },
                  { label: 'Officer Login', path: '/admin-login' }
                ].map(link => (
                  <li key={link.path}>
                    <Link to={link.path} style={{ fontSize: '13px', color: '#94A3B8', textDecoration: 'none', fontWeight: '500' }}
                      onMouseEnter={e => e.target.style.color = '#1A73E8'}
                      onMouseLeave={e => e.target.style.color = '#94A3B8'}
                    >{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={{ borderTop: '1px solid #1E293B', paddingTop: '24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <p style={{ fontSize: '12px', color: '#475569' }}>
              © {new Date().getFullYear()} Government of India — Ministry of Road Transport & Highways. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: '24px' }}>
              {['Privacy Policy', 'Terms of Use', 'RTI', 'Disclaimer'].map(item => (
                <a key={item} href="#" style={{ fontSize: '12px', color: '#475569', textDecoration: 'none' }}>{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
