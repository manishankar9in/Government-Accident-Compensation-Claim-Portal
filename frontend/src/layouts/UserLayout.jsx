import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldCheck, LogIn, UserPlus, FilePlus, CircleHelp as HelpCircle, LogOut, 
  Phone, Mail, MapPin, Search, Menu, X, ChevronRight, Globe, Bell, ArrowRight
} from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UserLayout() {
  const { user, logOut } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const navLinks = [
    { title: "Home", link: "/" },
    { title: "About Scheme", link: "/about-scheme" },
    { title: "Submit Claim", link: "/claim/new" },
    { title: "Track Claim", link: "/track-claim" },
    { title: "Contact Support", link: "/faq" },
    { title: "Officer Login", link: "/admin-login" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Poppins',sans-serif] selection:bg-green-100 selection:text-green-900">
      
      {/* SECTION: PREMIUM GOI TOP STRIP */}
      <div className="bg-[#0F172A] h-8 text-white text-xs flex items-center justify-between px-4 lg:px-12 z-[110] relative shadow-inner">
         <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 font-bold tracking-widest leading-none border-r border-white/10 pr-6 uppercase"><ShieldCheck className="w-4 h-4 text-[#16A34A]" /> Government of India</span> 
            <span className="hidden md:flex items-center gap-2 text-white/50 font-medium tracking-widest leading-none">Accident Compensation & Relief Dept.</span>
         </div>
         <div className="flex items-center gap-6">
            <span className="hidden sm:inline text-white/50 font-bold uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Skip to main content</span>
            <div className="flex items-center gap-3 border-l border-white/10 pl-6 h-full"> 
               <Globe className="w-3.5 h-3.5 opacity-40" /> 
               <span className="font-bold uppercase cursor-pointer hover:text-[#16A34A] transition-colors">English</span>
            </div>
         </div>
      </div>

      {/* SECTION: DEEP BLUE HEADER */}
      <header className="glass-header border-b border-slate-100 shadow-sm transition-all duration-300">
        <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between gap-10">
          
          <Link to="/" className="flex items-center gap-4 shrink-0 group">
             <div className="flex flex-col border-r border-slate-100 pr-6 h-10 justify-center">
                 <span className="text-xl font-extrabold text-[#0B3D91] tracking-tighter leading-none group-hover:text-[#16A34A] transition-colors">AccidentRelief <span className="text-[#16A34A]">.</span></span>
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] leading-none mt-1 opacity-90 group-hover:opacity-100">Government Portal</span>
             </div>
             <div className="flex items-center gap-4 grayscale group-hover:grayscale-0 transition-all duration-700 opacity-20 group-hover:opacity-100 scale-90 group-hover:scale-100">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/National_Informatics_Centre_Logo.png" alt="NIC" className="h-6" />
                 <img src="https://www.digitalindia.gov.in/writereaddata/files/di-header-logo_0.png" alt="Digital India" className="h-6" />
             </div>
          </Link>

          {/* INTEGRATED SEARCH HUB (MyScheme Style) */}
          <div className="hidden lg:flex items-center relative flex-1 max-w-lg z-50">
             <div className="absolute left-6 text-slate-300 group-focus-within:text-[#138808] transition-colors pointer-events-none">
                <Search className="w-4 h-4" />
             </div>
             <input 
                type="text" 
                placeholder="Search scheme name to browse..."
                className="w-full bg-slate-50 border border-slate-200 rounded-full pl-14 pr-6 py-3 text-xs font-bold text-slate-900 focus:bg-white focus:border-[#138808] focus:ring-4 focus:ring-green-50 outline-none transition-all placeholder:text-slate-300 placeholder:opacity-50"
             />
          </div>

          <div className="flex items-center gap-4 shrink-0">
             <div className="hidden xl:flex items-center gap-6 border-r border-slate-100 pr-8 h-8 h-full">
                {navLinks.map((link, idx) => (
                  <Link 
                    key={idx} 
                    to={link.link} 
                    className={`text-[13px] font-semibold tracking-wide relative py-2 ${location.pathname === link.link ? 'text-[#0B3D91] after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-[#16A34A]' : 'text-slate-600 hover:text-[#0B3D91] transition-all'}`}
                  >
                    {link.title}
                  </Link>
                ))}
             </div>

             {user ? (
               <div className="flex items-center gap-3">
                  <Link to="/dashboard" className="px-5 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded-full text-sm font-semibold tracking-wide hover:bg-[#0F172A] hover:text-white transition-all shadow-sm">My Dashboard</Link>
                  <button onClick={logOut} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all active:scale-90 border border-slate-100 rounded-full"><LogOut className="w-4 h-4" /></button>
               </div>
             ) : (
               <div className="flex items-center gap-3">
                  <Link to="/login" className="px-6 py-2.5 bg-[#0B3D91] text-white rounded-full text-sm font-semibold tracking-wide hover:bg-[#0F172A] shadow-md shadow-blue-900/20 transition-all flex items-center gap-3 active:scale-95">Sign In <ArrowRight className="w-4 h-4" /></Link>
               </div>
             )}
             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-900 hover:bg-slate-50 rounded-full transition-all">
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
             </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU INTERIOR */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed inset-x-0 top-28 bg-white border-b border-slate-100 shadow-2xl z-[90] p-8 space-y-6 flex flex-col"
          >
             {navLinks.map((link, idx) => (
                <Link key={idx} to={link.link} onClick={() => setIsMenuOpen(false)} className="text-sm font-black text-slate-900 uppercase tracking-widest border-b border-slate-50 pb-4">{link.title}</Link>
             ))}
             <Link to="/register" onClick={() => setIsMenuOpen(false)} className="w-full btn-pill py-5 text-center">Join National Registry Hub</Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION: CITIZEN SERVICE NODE (MAIN VIEW) */}
      <main className="flex-1 max-w-[1280px] mx-auto w-full py-8 px-6 relative bg-[#F8FAFC] overflow-hidden">
        {/* Animated Breadcrumb node */}
        <motion.div 
           initial={{ opacity: 0, x: -10 }}
           animate={{ opacity: 1, x: 0 }}
           className="flex items-center gap-2 text-[10px] text-slate-300 uppercase tracking-[0.3em] font-black mb-10"
        >
           <Link to="/" className="hover:text-blue-900">Portal Hub</Link>
           <ChevronRight className="w-2.5 h-2.5" />
           <span className="text-[#138808] drop-shadow-sm">{location.pathname === "/" ? "" : location.pathname.split('/').pop().toUpperCase()}</span>
        </motion.div>
        <Outlet />
      </main>

      {/* SECTION: MODERN MINISTERIAL FOOTER */}
      <footer className="bg-[#0F172A] text-white pt-20 pb-12 px-10 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-1 bg-[linear-gradient(to_right,#16A34A,#ffffff,#16A34A)]"></div>
         <div className="max-w-[1240px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16 opacity-90 border-b border-white/10 pb-16">
               <div className="space-y-6">
                  <div className="text-2xl font-bold tracking-tighter leading-none">AccidentRelief <span className="text-[#16A34A]">.</span></div>
                  <p className="text-sm font-medium text-white/60 leading-relaxed">Securely submit, verify and track accident relief claims across India. Designed for citizen trust.</p>
               </div>
               <div className="space-y-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-6 border-b-2 border-[#16A34A] inline-block pb-1">Citizen Services</h4>
                  <ul className="space-y-4 text-sm font-medium text-white/60">
                     <li><Link to="/claim/new" className="hover:text-[#16A34A] transition-colors">Submit a Claim</Link></li>
                     <li><Link to="/track-claim" className="hover:text-[#16A34A] transition-colors">Track Claim Status</Link></li>
                     <li><Link to="/faq" className="hover:text-[#16A34A] transition-colors">FAQ & Support</Link></li>
                  </ul>
               </div>
               <div className="space-y-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-6 border-b-2 border-[#16A34A] inline-block pb-1">Contact Portal</h4>
                  <ul className="space-y-4 text-sm font-medium text-white/60">
                     <li className="flex items-center gap-4 transition-colors"><Phone className="w-4 h-4 text-[#16A34A]" /> 1800-PORTAL-IN (Toll Free)</li>
                     <li className="flex items-center gap-4 transition-colors"><Mail className="w-4 h-4 text-[#16A34A]" /> relief-support@gov.in</li>
                  </ul>
               </div>
               <div className="flex flex-col gap-6 items-center md:items-end">
                  <div className="flex items-center gap-6 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-300 h-10 h-full"> 
                     <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/National_Informatics_Centre_Logo.png" alt="NIC" className="h-6" />
                     <img src="https://www.digitalindia.gov.in/writereaddata/files/di-header-logo_0.png" alt="Digital India" className="h-6" />
                  </div>
               </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between text-xs font-semibold text-white/40 tracking-wider gap-8">
               <p>© 2026 GOVERNMENT ACCIDENT COMPENSATION PORTAL • ALL RIGHTS RESERVED.</p>
               <div className="flex items-center gap-12 text-sm text-white/60">
                  <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                  <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}
