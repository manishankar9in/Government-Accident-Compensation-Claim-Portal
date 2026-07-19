import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, Mail, LogIn, UserPlus, ArrowRight, 
  HelpCircle, Globe, Shield, Phone, Fingerprint, RefreshCw, Key, ArrowRightCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AuthPage({ isRegister = false }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signIn, signUp, googleSignIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isRegister) {
        await signUp(email, password, fullName);
      } else {
        await signIn(email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Authentication Node Failure');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-[80vh] flex flex-col items-center justify-center py-10"
    >
      
      {/* MODERN EMERALD AUTH CARD */}
      <div className="w-full max-w-sm bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl p-10 relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-40 h-40 bg-green-50 rounded-full blur-3xl opacity-40 group-hover:opacity-100 transition-opacity"></div>
         
         <div className="text-center mb-10">
            <div className="w-16 h-16 bg-white shadow-xl shadow-green-900/10 text-[#138808] rounded-2xl flex items-center justify-center mx-auto mb-6 border border-green-50 group-hover:bg-[#138808] group-hover:text-white transition-all transform group-hover:rotate-12">
               <Fingerprint className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter leading-none mb-3">{isRegister ? "Join Hub" : "Hub Access"}</h2>
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest leading-none">Official Ministerial Registry Node</p>
         </div>

         <div className="space-y-8">
            {error && (
              <motion.div 
                 initial={{ opacity: 0, x: -10 }} 
                 animate={{ opacity: 1, x: 0 }}
                 className="p-4 bg-red-50 border-l-4 border-red-600 text-red-600 text-[10px] font-black uppercase tracking-widest leading-relaxed flex items-center justify-center gap-3 rounded-r-xl"
              >
                 <Shield className="w-4 h-4 shrink-0" /> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
               {isRegister && (
                 <div className="space-y-2">
                    <label className="label-gov ml-4">Legal Identify Name</label>
                    <input required className="gov-input-modern rounded-full px-6" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" />
                 </div>
               )}
               <div className="space-y-2">
                  <label className="label-gov ml-4">Registry Email</label>
                  <input required className="gov-input-modern rounded-full px-6" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@registry.in" />
               </div>
               <div className="space-y-2">
                  <label className="label-gov ml-4">Secure Passcode</label>
                  <input required className="gov-input-modern rounded-full px-6" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
               </div>

               <button disabled={loading} type="submit" className="w-full btn-pill py-4 shadow-2xl shadow-green-900/20 group/btn">
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>{isRegister ? "Authorize Registry" : "Execute Auth"} <ArrowRightCircle className="w-4 h-4 group-hover/btn:translate-x-1 transition-all" /></>
                  )}
               </button>
            </form>

            <div className="flex items-center gap-4 py-2 opacity-10">
               <div className="flex-1 h-[1px] bg-slate-900"></div>
               <span className="text-[8px] font-black uppercase">SSO Provider</span>
               <div className="flex-1 h-[1px] bg-slate-900"></div>
            </div>

            <button onClick={() => googleSignIn().then(() => navigate('/dashboard'))} className="w-full py-4 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-sm flex items-center justify-center gap-4 group/provider relative overflow-hidden">
               <Globe className="w-4 h-4 group-hover/provider:rotate-12 transition-all text-[#138808]" />
               Sync with Google Registry
            </button>
         </div>

         <div className="mt-10 text-center">
            <Link to={isRegister ? "/login" : "/register"} className="text-[10px] font-black text-slate-300 hover:text-[#138808] uppercase tracking-[0.2em] transition-all leading-none flex items-center justify-center gap-3">
               {isRegister ? "Signed Up? Log In Node" : "No Identity? Register Now"} <ArrowRight className="w-3 h-3 hover:translate-x-1" />
            </Link>
         </div>
      </div>

      <div className="mt-12 text-center opacity-30 flex flex-col items-center gap-4 select-none">
         <ShieldCheck className="w-10 h-10 text-[#138808]" />
         <span className="text-[9px] font-black uppercase tracking-[0.4em] leading-relaxed max-w-xs text-slate-800">"Zero Leakage National Unified Registry Hub v3"</span>
      </div>
    </motion.div>
  );
}
