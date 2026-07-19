import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  FilePlus, ClipboardList, CircleCheck, Clock, 
  MapPin, Calendar, Info, Phone, Mail, HelpCircle, 
  ArrowRight, ShieldCheck, Download, Activity, Globe, Send, ArrowRightCircle, Star, CircleX
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user } = useAuth();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const idToken = await user.getIdToken();
        const res = await axios.get('http://localhost:5000/api/claims/my-claims', {
          headers: { Authorization: `Bearer ${idToken}` }
        });
        setClaims(res.data.claims);
      } catch (err) {
        console.error("Dossier Sync Failure:", err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchClaims();
  }, [user]);

  const activeClaim = claims[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col min-h-screen bg-white space-y-10"
    >
      
      {/* SECTION: EMERALD SERVICE MATRIX (Modern Pill Icons) */}
      <section className="grid grid-cols-1 md:grid-cols-5 gap-6">
         {[
           { title: "File Claim", icon: FilePlus, link: "/claim/new", color: "emerald", desc: "Registry filing node v3.0" },
           { title: "Track Node", icon: Activity, link: "#history", color: "blue", desc: "Audit trail log registry" },
           { title: "Relief Hub", icon: Globe, link: "/schemes", color: "orange", desc: "Browse state mandates" },
           { title: "Support Hub", icon: Phone, link: "/faq", color: "slate", desc: "Technical helpdesk node" },
           { title: "Guidelines", icon: HelpCircle, link: "/faq", color: "cyan", desc: "Portal aide manuals" },
         ].map((card, idx) => (
           <motion.div key={idx} variants={itemVariants}>
              <Link to={card.link} className="service-card group flex flex-col items-center text-center hover:border-[#138808] border-2 border-transparent">
                 <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#138808] group-hover:text-white transition-all transform group-hover:rotate-12 shadow-inner border border-slate-100">
                    <card.icon className="w-6 h-6" />
                 </div>
                 <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-widest leading-none mb-1 opacity-70 group-hover:opacity-100 group-hover:text-[#138808]">{card.title}</h4>
                 <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest leading-none mt-2 opacity-60">"Executed Node Hub"</span>
              </Link>
           </motion.div>
         ))}
      </section>

      {/* SECTION: MODERN DOSSIER HUB (Live Status Timeline) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10" id="status">
         
         <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[2rem] p-10 flex flex-col h-full relative overflow-hidden shadow-2xl shadow-green-900/5 group border-t-4 border-t-[#138808]">
            <div className="flex items-center justify-between mb-12">
               <div className="space-y-3">
                  <h3 className="text-2xl font-black text-[#1a5336] leading-none uppercase tracking-tight">Relief Registry Status</h3>
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] opacity-60">
                     {activeClaim ? `Ministerial Dossier Hub Account Node v.2026.4.4` : "Awaiting National Relief Registry Intake"}
                  </p>
               </div>
               {activeClaim && (
                 <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-2 ${ activeClaim.status === 'Pending' ? 'bg-orange-50 border-orange-100 text-orange-700' : activeClaim.status === 'Approved' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'} animate-pulse shadow-sm`}>{activeClaim.status} Hub</span>
               )}
            </div>

            {activeClaim ? (
               <div className="space-y-12 py-4">
                  {/* EMERALD TIMELINE NODE */}
                  <div className="relative flex justify-between items-center max-w-xl mx-auto mb-16 px-10">
                     <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-50 -translate-y-1/2 -z-10"></div>
                     <div className="absolute top-1/2 left-0 h-1 bg-[#138808] -translate-y-1/2 -z-10 transition-all duration-1000 shadow-[0_0_10px_rgba(19,136,8,0.5)]" 
                          style={{ width: activeClaim.status === 'Pending' ? '50%' : activeClaim.status === 'Approved' ? '100%' : '0%' }}></div>
                     
                     {[
                       { step: "Registry", icon: FilePlus, active: true },
                       { step: "Audit Hub", icon: Clock, active: true },
                       { step: "Pledge", icon: CheckCircle, active: activeClaim.status === 'Approved' }
                     ].map((s, i) => (
                       <div key={i} className="flex flex-col items-center gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-500 shadow-xl ${s.active ? 'bg-[#138808] border-white text-white scale-110' : 'bg-white border-slate-50 text-slate-100'}`}>
                             <s.icon className="w-5 h-5" />
                          </div>
                          <span className={`text-[9px] font-black uppercase tracking-widest ${s.active ? 'text-[#1a5336]' : 'text-slate-200 opacity-40'}`}>{s.step} Node</span>
                       </div>
                     ))}
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-8 rounded-[1.5rem] grid grid-cols-1 md:grid-cols-3 gap-10 group-hover:bg-white transition-all duration-700 shadow-inner group-hover:shadow-xl">
                     <div className="flex flex-col gap-2">
                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Regional Hub Unit</span>
                        <span className="text-[13px] font-black text-[#1a5336] uppercase flex items-center gap-3"><MapPin className="w-4 h-4 text-[#138808]" /> {activeClaim.state} Hub</span>
                     </div>
                     <div className="flex flex-col gap-2">
                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Mandate Category</span>
                        <span className="text-[13px] font-black text-[#1a5336] uppercase flex items-center gap-3"><Star className="w-4 h-4 text-[#138808]" /> {activeClaim.accidentType} Mandate</span>
                     </div>
                     <div className="flex flex-col gap-2">
                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Certified Recipient</span>
                        <span className="text-[13px] font-black text-[#1a5336] uppercase flex items-center gap-3 truncate"><Send className="w-4 h-4 text-[#138808]" /> {activeClaim.nomineeName}</span>
                     </div>
                  </div>
               </div>
            ) : (
               <div className="flex-1 flex flex-col items-center justify-center py-20 grayscale opacity-40 gap-10">
                  <Activity className="w-20 h-20 text-slate-100" />
                  <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-300 mt-6 opacity-60">"Awaiting Ministerial Application Registry Node Sync..."</p>
                  <Link to="/claim/new" className="btn-pill py-5 px-12 shadow-2xl">Initialize Relief Hub Dossier</Link>
               </div>
            )}
         </div>

         {/* EMERALD SUPPORT HUB (Column 3) */}
         <div className="bg-[#1a5336] text-white rounded-[2rem] p-10 flex flex-col justify-between group overflow-hidden border-4 border-white shadow-2xl shadow-green-900/20 relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-900/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="space-y-6 relative z-10">
               <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-[1.5rem] flex items-center justify-center mb-10 transform group-hover:rotate-12 transition-all">
                  <Phone className="w-6 h-6 text-[#138808]" />
               </div>
               <h4 className="text-xl font-black uppercase tracking-tight leading-none opacity-90">Support Registry</h4>
               <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] leading-relaxed">Official ministerial helpdesk for the accidental compensation hub. Access technical audits and dossier help 24/7.</p>
            </div>
            <div className="space-y-6 mt-16 relative z-10">
               <div className="flex items-center gap-6"><span className="text-[10px] font-black opacity-30 tracking-widest">PORTAL HUB:</span><span className="text-lg font-black tracking-tighter">1033 (Toll Free)</span></div>
               <Link to="/faq" className="w-full py-4 bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.4em] text-white/40 hover:text-white hover:bg-white/10 rounded-full text-center block transition-all shadow-xl">Operational Aide Node</Link>
            </div>
         </div>
      </section>

      {/* SECTION: EMERALD AUDIT HISTORY (Logs) */}
      <section className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden flex flex-col shadow-2xl shadow-green-900/5" id="history">
         <div className="bg-slate-50 px-10 py-6 flex items-center justify-between border-b border-slate-100 text-[#1a5336]">
            <span className="text-[11px] font-black uppercase tracking-[0.5em] flex items-center gap-4 leading-none opacity-80"><Star className="w-4 h-4 text-[#138808]" /> Registry History Node</span>
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest opacity-60">National Portfolio Audit v2.4</span>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full border-collapse">
               <thead>
                  <tr className="bg-white border-b border-slate-50">
                     <th className="px-10 py-5 text-left text-[10px] font-black text-slate-300 uppercase tracking-widest">Dossier ID</th>
                     <th className="px-10 py-5 text-left text-[10px] font-black text-slate-300 uppercase tracking-widest">Registry Date</th>
                     <th className="px-10 py-5 text-left text-[10px] font-black text-slate-300 uppercase tracking-widest">Regional Unit</th>
                     <th className="px-10 py-5 text-left text-[10px] font-black text-slate-300 uppercase tracking-widest">Audit Lifecycle</th>
                     <th className="px-10 py-5 text-right text-[10px] font-black text-slate-300 uppercase tracking-widest">Verification Node</th>
                  </tr>
               </thead>
               <tbody>
                  {claims.length > 0 ? (
                    claims.map((claim, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors cursor-pointer group border-b border-slate-50 last:border-0">
                         <td className="px-10 py-6 text-[12px] font-black text-[#138808] font-mono tracking-widest">#{claim._id.slice(-8).toUpperCase()}</td>
                         <td className="px-10 py-6 text-[10px] font-black text-slate-400 opacity-60 uppercase">{new Date(claim.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}</td>
                         <td className="px-10 py-6 text-[12px] font-black text-[#1a5336] uppercase tracking-tight">{claim.state} Node</td>
                         <td className="px-10 py-6">
                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border-2 ${ claim.status === 'Pending' ? 'bg-orange-50 border-orange-100 text-orange-700' : claim.status === 'Approved' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'}`}>{claim.status}</span>
                         </td>
                         <td className="px-10 py-6 text-right">
                            <Link to="/schemes" className="text-slate-200 group-hover:text-[#138808] transition-colors uppercase text-[10px] font-black tracking-widest flex items-center justify-end gap-3">Verify Registry <ArrowRightCircle className="w-4 h-4 group-hover:translate-x-2 transition-transform" /></Link>
                         </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                       <td colSpan="5" className="py-24 text-center">
                          <span className="text-[12px] font-black uppercase opacity-20 tracking-[0.4em] text-[#1a5336]">"No Ministerial Dossiers Synchronized with Registry"</span>
                       </td>
                    </tr>
                  )}
               </tbody>
            </table>
         </div>
      </section>

    </motion.div>
  );
}
