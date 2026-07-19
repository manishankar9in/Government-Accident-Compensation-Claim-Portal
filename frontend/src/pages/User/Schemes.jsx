import { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Briefcase, MapPin, BadgeIndianRupee, ChevronRight, 
  Search, ShieldCheck, Filter, Info, FileText, CircleCheck, ArrowRightCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Schemes() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState('All Regions');

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/schemes/all');
        setSchemes(res.data.schemes);
      } catch (err) {
        console.error("Master Registry Sync Failure:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  const indianStates = [
    'All Regions', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const filteredSchemes = selectedState === 'All Regions' 
    ? schemes 
    : schemes.filter(s => s.state === selectedState);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col md:flex-row gap-10 min-h-[70vh] items-start"
    >
      
      {/* MODERN EMERALD FILTER SIDEBAR */}
      <aside className="w-full md:w-64 space-y-6 sticky top-28">
         <div className="bg-white border border-slate-100 rounded-[1.5rem] p-6 shadow-xl shadow-green-900/5 space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-full blur-3xl opacity-40 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-3"><Filter className="w-4 h-4 text-[#138808]" /> Registry Filters</h3>
            
            <div className="space-y-3">
               <label className="text-[9px] font-black text-slate-300 uppercase tracking-widest leading-none ml-2">Regional Hub</label>
               <div className="relative group overflow-hidden">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-200 group-hover:text-[#138808] transition-colors" />
                  <select 
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-full pl-12 pr-6 py-3.5 text-[10px] font-black text-slate-900 outline-none transition-all uppercase tracking-widest cursor-pointer hover:bg-white focus:ring-4 focus:ring-green-50"
                  >
                     {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
               </div>
            </div>

            <div className="pt-6 border-t border-slate-50 flex flex-col gap-4 text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] leading-relaxed opacity-60">
               <div className="flex items-center gap-3"><CheckCircle className="w-3 h-3 text-[#138808]" /> Active Mandates </div>
               <div className="flex items-center gap-3"><CheckCircle className="w-3 h-3 text-[#138808]" /> Cloud Nodal Sync </div>
            </div>
         </div>

         <div className="bg-[#1a5336] text-white rounded-[1.5rem] p-8 relative overflow-hidden group shadow-2xl shadow-green-900/40">
            <ShieldCheck className="w-12 h-12 text-[#138808] mb-8 opacity-40 group-hover:opacity-100 transition-all transform group-hover:rotate-12" />
            <h4 className="text-sm font-black uppercase tracking-tight leading-none mb-4 opacity-90">Ministerial Hub Notice</h4>
            <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest leading-relaxed">Refer specifically to state-level guidelines for the mandatory documentation registry before filing.</p>
         </div>
      </aside>

      {/* MODERN MANDATE PANEL (Emerald Content Grid) */}
      <div className="flex-1 space-y-10">
         
         <div className="bg-white border border-slate-100 rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-2xl shadow-green-900/5 group border-t-4 border-t-[#138808]">
            <div className="space-y-2">
               <h2 className="text-3xl font-black text-[#1a5336] uppercase tracking-tight leading-none">Relief Registry <span className="text-[#138808]">Hub Node</span></h2>
               <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest opacity-60 leading-none mt-2">"National Unified Accidental Compensation Framework v2026.4"</p>
            </div>
            <div className="bg-green-50/50 border border-green-50 rounded-full px-8 py-3 flex items-center gap-6 shadow-inner group-hover:scale-105 transition-transform">
               <span className="text-3xl font-black text-[#138808] leading-none">{filteredSchemes.length}</span>
               <span className="text-[9px] font-black text-[#1a5336] uppercase tracking-[0.2em] leading-none">Active <br/>Mandates</span>
            </div>
         </div>

         {loading ? (
            <div className="flex flex-col items-center justify-center py-40 grayscale opacity-20 gap-6">
               <div className="w-10 h-10 border-4 border-[#138808] border-t-transparent rounded-full animate-spin"></div>
               <span className="text-[11px] font-black uppercase tracking-[0.5em]">Synchronizing Mandates Hub Node...</span>
            </div>
         ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <AnimatePresence mode="popLayout">
               {filteredSchemes.map((s, idx) => (
                 <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={s._id} 
                    className="service-card flex flex-col justify-between group/scheme border-2 border-transparent hover:border-[#138808]"
                 >
                    <div className="space-y-8 flex-1">
                       <div className="flex items-center justify-between">
                          <div className="w-14 h-14 bg-slate-50 text-[#1a5336] shadow-inner border border-slate-100 flex items-center justify-center rounded-[1.5rem] group-hover/scheme:bg-[#138808] group-hover/scheme:text-white transition-all transform group-hover/scheme:rotate-6">
                             <Briefcase className="w-7 h-7" />
                          </div>
                          <span className="px-3 py-1 bg-green-50 text-[#138808] border border-green-50 rounded text-[9px] font-black uppercase tracking-widest opacity-70 leading-none">{s.state} Node Hub</span>
                       </div>
                       
                       <div className="space-y-4">
                          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter leading-tight group-hover/scheme:text-[#138808] transition-colors">{s.schemeName} Portfolio</h3>
                          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest opacity-70 leading-relaxed max-w-sm line-clamp-3">"Government mandate for providing financial relief and dignified compensation to nominees of citizens affected by mortality in road accidental incidents."</p>
                          <div className="flex items-center gap-10 pt-6 border-t border-slate-50 opacity-40">
                             <div className="flex items-center gap-3"><Info className="w-4 h-4 text-[#138808]" /><span className="text-[9px] font-black text-slate-900 tracking-widest uppercase">Eligibility Certified</span></div>
                             <div className="flex items-center gap-3"><FileText className="w-4 h-4 text-[#138808]" /><span className="text-[9px] font-black text-slate-900 tracking-widest uppercase">Nodal Logs</span></div>
                          </div>
                       </div>
                    </div>

                    <div className="pt-10 border-t border-slate-50 mt-10">
                       <div className="flex items-center justify-between mb-8">
                          <div className="text-left">
                             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block leading-none mb-1">Authorized Reward Hub</span>
                             <span className="text-3xl font-black text-[#1a5336] tracking-tighter leading-none group-hover/scheme:text-[#138808] transition-colors">₹{(s.authorizedAmount || 0).toLocaleString('en-IN')}</span>
                          </div>
                          <Link to="/register" className="w-12 h-12 bg-slate-50 text-[#138808] rounded-full flex items-center justify-center hover:bg-[#1a5336] hover:text-white transition-all shadow-xl shadow-green-900/5"><ChevronRight className="w-6 h-6" /></Link>
                       </div>
                       <Link to="/claim/new" className="w-full btn-pill py-4 group-hover/scheme:shadow-green-900/30">INITIALIZE REGISTRY RELIEF HUB</Link>
                    </div>
                 </motion.div>
               ))}
               </AnimatePresence>
            </div>
         )}
      </div>

    </motion.div>
  );
}
