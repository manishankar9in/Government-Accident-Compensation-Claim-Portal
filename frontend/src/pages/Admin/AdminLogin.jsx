import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, Lock, Mail, ChevronRight, Fingerprint, Key, Building2, Briefcase
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [deptCode, setDeptCode] = useState('');
  const [role, setRole] = useState('Police Officer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { adminSignIn } = useAuth();
  const navigate = useNavigate();

  const handleAdminSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Example logic
    const isGovDomain = email.endsWith('@gov.in') || email === 'admin@gmail.com' || email === 'government@portalclaim.in';
    
    if (!isGovDomain) {
      setError('Unauthorized Access. Official government email id required.');
      setLoading(false);
      return;
    }

    if (deptCode.trim() === '') {
       setError('Department verification code is required.');
       setLoading(false);
       return;
    }

    try {
      await adminSignIn(email, password); // Assumes role/dept logic handled in backend contextually
      navigate('/admin-dashboard');
    } catch (err) {
      setError('Authentication failed. Please check credentials or permissions.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-10 bg-[#0F172A]">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-2xl p-10 relative overflow-hidden"
      >
         <div className="absolute top-0 left-0 w-full h-3 bg-[#0B3D91]"></div>
         <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-2xl opacity-40"></div>
         
         <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#0B3D91]/10 text-[#0B3D91] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-[#0B3D91]/20">
               <Fingerprint className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-[#0F172A] uppercase tracking-tight mb-2">Officer Portal</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Restricted Government Access</p>
         </div>

         <div className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border-l-4 border-red-600 text-red-600 text-xs font-bold uppercase tracking-widest flex items-center gap-3">
                 <ShieldCheck className="w-4 h-4 shrink-0" /> {error}
              </div>
            )}

            <form onSubmit={handleAdminSignIn} className="space-y-5 relative z-10">
               
               <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Official Email ID</label>
                  <div className="relative group">
                     <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0B3D91] transition-colors" />
                     <input required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="officer@state.gov.in" />
                  </div>
               </div>

               <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Secure Password</label>
                  <div className="relative group">
                     <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0B3D91] transition-colors" />
                     <input required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                  </div>
               </div>

               <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Department Code / PIN</label>
                  <div className="relative group">
                     <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0B3D91] transition-colors" />
                     <input required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={deptCode} onChange={(e) => setDeptCode(e.target.value)} placeholder="e.g. POL-101" />
                  </div>
               </div>

               <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Authorization Role</label>
                  <div className="relative group">
                     <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0B3D91] transition-colors" />
                     <select className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all appearance-none" value={role} onChange={(e) => setRole(e.target.value)}>
                        <option>Police Officer</option>
                        <option>Medical Officer</option>
                        <option>District Revenue Officer</option>
                        <option>State Nodal Officer</option>
                     </select>
                  </div>
               </div>

               <button disabled={loading} type="submit" className="w-full py-4 mt-4 bg-[#0B3D91] text-white font-bold rounded-xl shadow-md hover:bg-[#0F172A] transition-colors flex items-center justify-center gap-2">
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <><Lock className="w-4 h-4" /> Secure Login</>
                  )}
               </button>
            </form>
         </div>

         <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <Link to="/" className="text-sm font-bold text-slate-500 hover:text-[#0B3D91] transition-colors inline-flex items-center gap-2">
               <ChevronRight className="w-4 h-4 rotate-180" /> Back to Citizen Portal
            </Link>
         </div>
      </motion.div>

      <div className="mt-12 text-center text-white/40 flex flex-col items-center gap-4 select-none max-w-xs mx-auto">
         <ShieldCheck className="w-8 h-8 opacity-50" />
         <span className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">This is a restricted government portal. Unauthorized access is strictly prohibited and punishable under law.</span>
      </div>
    </div>
  );
}
