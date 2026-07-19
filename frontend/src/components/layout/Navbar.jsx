import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, Search, Menu, X, ArrowRight, LogOut, Globe, Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../../hooks/useAuth';
import Button from '../common/Button';

const Navbar = () => {
  const { user, handleLogout, isAuthenticated } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { title: "Home", link: "/" },
    { title: "About Scheme", link: "/about" },
    { title: "Submit Claim", link: "/submit-claim" },
    { title: "Track Claim", link: "/track-claim" },
    { title: "Contact Support", link: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* GOI TOP STRIP */}
      <div className="bg-[#0F172A] h-8 text-white text-[10px] flex items-center justify-between px-6 lg:px-12 shadow-inner">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 font-bold tracking-widest uppercase border-r border-white/10 pr-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" /> Government of India
          </span> 
          <span className="hidden md:flex items-center gap-2 text-white/50 font-medium tracking-widest uppercase">
            Accident Compensation & Relief Dept.
          </span>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3 border-l border-white/10 pl-6 h-full"> 
              <Globe className="w-3 h-3 opacity-40" /> 
              <span className="font-bold uppercase cursor-pointer hover:text-[#16A34A] transition-colors tracking-widest">English</span>
           </div>
        </div>
      </div>

      {/* MAIN NAV */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm h-20">
        <div className="max-w-[1440px] mx-auto px-6 h-full flex items-center justify-between gap-8">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-4 shrink-0 group">
             <div className="flex flex-col border-r border-slate-100 pr-6 h-10 justify-center">
                 <span className="text-xl font-extrabold text-[#0B3D91] tracking-tighter leading-none group-hover:text-[#16A34A] transition-colors">
                  AccidentRelief<span className="text-[#16A34A]">.</span>
                 </span>
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] leading-none mt-1">Government Portal</span>
             </div>
          </Link>

          {/* Nav Links - Desktop */}
          <div className="hidden xl:flex items-center gap-8 h-full">
            {navLinks.map((link, idx) => (
              <Link 
                key={idx} 
                to={link.link} 
                className={`text-[13px] font-bold tracking-wide relative py-2 transition-all ${ location.pathname === link.link ? 'text-[#0B3D91] after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-[#16A34A]' : 'text-slate-500 hover:text-[#0B3D91]'}`}
              >
                {link.title}
              </Link>
            ))}
          </div>

          {/* Action Hub */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link to={user?.role === 'admin' ? '/admin/dashboard' : '/citizen/my-claims'}>
                  <Button variant="ghost" size="sm" className="hidden md:flex">Dashboard</Button>
                </Link>
                <div className="h-8 w-px bg-slate-100 hidden md:block"></div>
                <button 
                  onClick={handleLogout}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all border border-slate-100 rounded-full"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link to="/login">
                <Button size="sm" className="hidden md:flex" icon={ArrowRight}>Sign In</Button>
              </Link>
            )}
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="xl:hidden w-10 h-10 flex items-center justify-center text-slate-900 border border-slate-100 rounded-full hover:bg-slate-50"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE NAV */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-b border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <Link 
                  key={idx} 
                  to={link.link} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-bold text-slate-600 hover:text-[#0B3D91] py-2 border-b border-slate-50"
                >
                  {link.title}
                </Link>
              ))}
              {!isAuthenticated ? (
                <Link to="/login" className="pt-4" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full">Sign In</Button>
                </Link>
              ) : (
                <Button variant="outline" className="w-full" onClick={() => { handleLogout(); setIsMenuOpen(false); }}>Logout</Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
