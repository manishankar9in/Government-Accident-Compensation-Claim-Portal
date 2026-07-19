import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, LogIn, ShieldCheck, ArrowRight, ArrowLeft, Home } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const CAROUSEL_IMAGES = [
  {
    url: 'https://img.freepik.com/premium-photo/disaster-from-aerial-view-train-derailment-accident-generative-ai_634358-1343.jpg?w=2000',
    caption: 'Train Accident Relief',
    sub: 'Comprehensive compensation for train accident victims'
  },
  {
    url: 'https://media.assettype.com/freepressjournal/2025-07-30/b7hdohpb/bus-accident.jpg',
    caption: 'Bus Accident Relief',
    sub: 'Ex-gratia for state bus accident passengers'
  },
  {
    url: 'https://th.bing.com/th/id/OIP._0bSTJObbHhY6NnawhzX5QHaE8?w=259&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
    caption: 'Disaster Accident Relief',
    sub: 'Emergency relief for natural disaster victims'
  },
  {
    url: 'https://as1.ftcdn.net/v2/jpg/05/86/58/06/1000_F_586580679_9EwD1eEZSlSqA7AFUmdAPvTTc4r0tPR1.jpg',
    caption: 'Road Accident Relief',
    sub: 'Compensation for road and highway accident victims'
  },
  {
    url: 'https://static.vecteezy.com/system/resources/previews/030/761/218/large_2x/plane-crash-crashed-airplane-air-accident-generative-ai-photo.jpg',
    caption: 'Aeroplane Accident Relief',
    sub: 'Compensation for aviation accident victims'
  },
  {
    url: 'https://images.tmcnet.com/tmc/misc/articles/image/2022-nov/2417273951-AdobeStock_491720305-trucks-fleet-IOT-safety-management-supersize-1200x630.jpeg',
    caption: 'Other Accident Relief',
    sub: 'Compensation for other types of accidents'
  }
];

const CitizenLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const { loginCitizen, loginWithGoogle, isLoggedIn, role, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const fromRedirect = location.state?.from || '/citizen/my-claims';

  // Auto-advance carousel every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isLoggedIn && role === 'user' && !localStorage.getItem('adminToken')) {
      navigate('/citizen/my-claims', { replace: true });
    }
  }, [isLoggedIn, role, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await loginCitizen(email, password);
    if (result.success) {
      navigate(fromRedirect, { replace: true });
    } else {
      setError(result.message || 'Login failed. Please verify credentials.');
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    const result = await loginWithGoogle();
    if (result.success) {
      navigate(fromRedirect, { replace: true });
    } else {
      setError(result.message || 'Google sign-in failed.');
    }
  };

  const current = CAROUSEL_IMAGES[carouselIndex];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Left Panel — Image Carousel */}
      <div style={{ flex: '1', position: 'relative', overflow: 'hidden', display: 'none' }} className="login-left-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={carouselIndex}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <img
              src={current.url}
              alt={current.caption}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => { e.target.style.background = 'linear-gradient(135deg, #0B3D91, #1A73E8)'; }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(9,13,22,0.55) 0%, rgba(9,13,22,0.3) 40%, rgba(9,13,22,0.85) 100%)' }} />

        {/* Top branding */}
        {/* Home button - top-left */}
        <div style={{ position: 'absolute', top: '32px', left: '32px', zIndex: 10 }}>
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '10px', color: 'white', textDecoration: 'none', fontSize: '13px', fontWeight: '700', transition: 'all 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>

        {/* Logo branding */}
        <div style={{ position: 'absolute', top: '32px', right: '32px', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 10 }}>
          <div>
            <div style={{ fontSize: '15px', fontWeight: '800', color: 'white', textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>GovRelief</div>
            <div style={{ fontSize: '10px', fontWeight: '600', color: 'rgba(255,255,255,0.65)', letterSpacing: '0.08em' }}>ACCIDENT RELIEF NETWORK</div>
          </div>
          <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.25)' }}>
            <ShieldCheck size={20} color="white" />
          </div>
        </div>

        {/* Bottom caption */}
        <div style={{ position: 'absolute', bottom: '40px', left: '32px', right: '32px', zIndex: 10 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={carouselIndex}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'rgba(255,255,255,0.65)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                Active Scheme
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'white', marginBottom: '6px', lineHeight: '1.3', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                {current.caption}
              </h3>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5' }}>
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Dots */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
            {CAROUSEL_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCarouselIndex(i)}
                style={{
                  width: i === carouselIndex ? '28px' : '8px',
                  height: '8px',
                  borderRadius: '100px',
                  background: i === carouselIndex ? 'white' : 'rgba(255,255,255,0.35)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.35s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Login Form */}
      <div style={{ flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', minHeight: '100vh', background: 'linear-gradient(160deg, #F0F4FF 0%, #F8FAFC 100%)' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ width: '100%', maxWidth: '440px' }}
        >
          {/* Header */}
          <div style={{ position: 'relative', textAlign: 'center', marginBottom: '36px' }}>
            {/* Home link - top-right */}
            <Link
              to="/"
              style={{ position: 'absolute', top: '0', right: '0', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#6B7280', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#0B3D91'}
              onMouseLeave={e => e.currentTarget.style.color = '#6B7280'}
            >
              <Home size={14} /> Home
            </Link>

            <div style={{ width: '58px', height: '58px', background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 10px 30px rgba(11,61,145,0.35)' }}>
              <ShieldCheck size={27} color="white" />
            </div>
            <div style={{ fontSize: '10px', fontWeight: '800', color: '#1A73E8', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>GOVRELIEF — CITIZEN LOGIN</div>
            <h1 style={{ fontSize: '27px', fontWeight: '900', color: '#0F172A', marginBottom: '8px', letterSpacing: '-0.025em' }}>Welcome Back</h1>
            <p style={{ fontSize: '13px', color: '#6B7280' }}>Sign in to access your claims and compensation status</p>
          </div>

          {/* Card */}
          <div style={{ background: 'white', borderRadius: '22px', padding: '36px', border: '1px solid #E2E8F0', boxShadow: '0 12px 40px rgba(0,0,0,0.09), 0 2px 8px rgba(0,0,0,0.04)' }}>
            {error && (
              <div style={{ padding: '12px 16px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '10px', fontSize: '13px', color: '#DC2626', fontWeight: '600', marginBottom: '24px', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#374151', marginBottom: '8px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    style={{ width: '100%', padding: '13px 14px 13px 40px', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', background: '#FAFBFC', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                    onFocus={e => { e.target.style.borderColor = '#1A73E8'; e.target.style.boxShadow = '0 0 0 3px rgba(26,115,232,0.12)'; e.target.style.background = 'white'; }}
                    onBlur={e => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; e.target.style.background = '#FAFBFC'; }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label style={{ fontSize: '11px', fontWeight: '700', color: '#374151', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Password</label>
                  <Link to="/forgot-password" style={{ fontSize: '12px', fontWeight: '600', color: '#1A73E8', textDecoration: 'none' }}>Forgot Password?</Link>
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} color="#9CA3AF" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    style={{ width: '100%', padding: '13px 14px 13px 40px', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', background: '#FAFBFC', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                    onFocus={e => { e.target.style.borderColor = '#1A73E8'; e.target.style.boxShadow = '0 0 0 3px rgba(26,115,232,0.12)'; e.target.style.background = 'white'; }}
                    onBlur={e => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none'; e.target.style.background = '#FAFBFC'; }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                style={{ width: '100%', padding: '14px', background: isLoading ? '#94A3B8' : 'linear-gradient(135deg, #0B3D91, #1A73E8)', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: isLoading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: isLoading ? 'none' : '0 4px 14px rgba(11,61,145,0.35)', fontFamily: 'inherit' }}
              >
                <LogIn size={16} /> {isLoading ? 'Signing In...' : 'Sign In to Portal'}
              </button>
            </form>

            {/* Divider */}
            <div style={{ margin: '24px 0', position: 'relative', textAlign: 'center' }}>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, borderTop: '1px solid #E2E8F0', zIndex: 0 }} />
              <span style={{ position: 'relative', background: 'white', padding: '0 14px', fontSize: '11px', fontWeight: '700', color: '#9CA3AF', letterSpacing: '0.06em' }}>OR CONTINUE WITH</span>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              style={{ width: '100%', padding: '13px', background: 'white', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', fontWeight: '600', color: '#374151', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontFamily: 'inherit', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#BFDBFE'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#E2E8F0'}
            >
              <svg style={{ width: '18px', height: '18px' }} viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                <path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
              </svg>
              Continue with Google Account
            </button>
          </div>

          <p style={{ marginTop: '24px', textAlign: 'center', fontSize: '13px', color: '#6B7280' }}>
            New user?{' '}
            <Link to="/register" style={{ fontWeight: '700', color: '#0B3D91', textDecoration: 'none' }}>
              Create an account <ArrowRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default CitizenLogin;
