import { Link } from 'react-router-dom';
import { 
  ShieldCheck, FilePlus, ClipboardList, Activity, ArrowRight, Shield, Globe, Award, Database, Briefcase, 
  MapPin, Phone, Mail, ChevronRight, Zap, Search, Bell, AlertTriangle, AlertCircle, PlayCircle, Smartphone, Send, Star, User, HeartPulse, ExternalLink, HelpCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col min-h-screen bg-white"
    >
      
      {/* HERO SECTION */}
      <section className="bg-[#0B3D91] py-20 px-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#16A34A]/20 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/4"></div>
         
         <div className="max-w-[1240px] mx-auto flex flex-col items-center justify-center text-center relative z-10 space-y-8">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 border border-white/20 text-white rounded-full text-xs font-semibold tracking-wider">
               <AlertCircle className="w-4 h-4 text-[#EA580C]" /> Emergency Accident Support Banner
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight max-w-4xl">
               Government Accident <br/> Compensation Portal
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-blue-100 font-medium max-w-2xl">
               Securely submit, verify and track accident relief claims across India.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-6">
               <Link to="/claim/new" className="px-8 py-4 bg-[#16A34A] text-white text-sm font-semibold rounded-lg shadow-lg shadow-green-900/30 hover:bg-green-700 transition-all flex items-center justify-center gap-3">
                  Submit a Claim <FilePlus className="w-4 h-4" />
               </Link>
               <Link to="/track-claim" className="px-8 py-4 bg-white text-[#0B3D91] text-sm font-semibold rounded-lg shadow-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                  Track Claim <Activity className="w-4 h-4" />
               </Link>
               <Link to="/admin-login" className="px-8 py-4 bg-[#0F172A] text-white text-sm font-semibold rounded-lg shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-3 border border-slate-700">
                  Officer Login <Shield className="w-4 h-4" />
               </Link>
            </motion.div>
         </div>
      </section>

      {/* HOW IT WORKS (3 STEP CARDS) */}
      <section className="py-20 px-6 bg-[#F8FAFC]">
         <div className="max-w-[1240px] mx-auto">
            <div className="text-center mb-16 space-y-4">
               <h2 className="text-3xl font-bold text-[#0F172A]">How it Works</h2>
               <p className="text-slate-500 font-medium">Simple 3-step process to claim compensation securely.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { step: "1", title: "Submit Verification", desc: "Fill out the online claim form with personal details, accident info, and upload required documents like FIR and Medical reports.", icon: FilePlus, color: "blue" },
                 { step: "2", title: "Official Verification", desc: "Your claim will be verified by designated Police, Medical, and District Revenue Officers at various stages.", icon: ShieldCheck, color: "orange" },
                 { step: "3", title: "Relief Disbursed", desc: "Once fully verified and approved, the compensation amount is directly released to the victim's bank account.", icon: Award, color: "green" },
               ].map((s, i) => (
                  <motion.div key={i} variants={itemVariants} className="bg-white p-8 border border-[#E2E8F0] rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                     <div className="text-6xl font-black text-slate-100 absolute -top-4 -right-4 z-0 group-hover:text-blue-50 transition-colors">{s.step}</div>
                     <div className="relative z-10">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white ${s.color === 'blue' ? 'bg-[#0B3D91]' : s.color === 'orange' ? 'bg-[#EA580C]' : 'bg-[#16A34A]'}`}>
                           <s.icon className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-bold text-[#0F172A] mb-3">{s.title}</h3>
                        <p className="text-slate-600 leading-relaxed font-medium">{s.desc}</p>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* BENEFITS & SCHEME HIGHLIGHTS */}
      <section className="py-20 px-6">
         <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={itemVariants} className="space-y-8">
               <div>
                  <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Scheme Highlights & Benefits</h2>
                  <p className="text-slate-600 font-medium text-lg">The Government provides comprehensive financial assistance to victims and their families.</p>
               </div>
               
               <ul className="space-y-6">
                  <li className="flex gap-4">
                     <div className="mt-1 w-6 h-6 rounded-full bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4" />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#0F172A]">Direct Bank Transfer</h4>
                        <p className="text-slate-500 font-medium text-sm mt-1">100% transparent direct fund distribution eliminating middlemen.</p>
                     </div>
                  </li>
                  <li className="flex gap-4">
                     <div className="mt-1 w-6 h-6 rounded-full bg-[#EA580C]/10 text-[#EA580C] flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4" />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#0F172A]">Faster Processing</h4>
                        <p className="text-slate-500 font-medium text-sm mt-1">Digital multi-tier approval system significantly reduces red tape.</p>
                     </div>
                  </li>
                  <li className="flex gap-4">
                     <div className="mt-1 w-6 h-6 rounded-full bg-[#0B3D91]/10 text-[#0B3D91] flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4" />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#0F172A]">Universal Coverage</h4>
                        <p className="text-slate-500 font-medium text-sm mt-1">Applicable to road transport, industrial disasters, and unorganized sector accidents.</p>
                     </div>
                  </li>
               </ul>
            </motion.div>
            
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
               <div className="bg-[#0B3D91] p-8 rounded-2xl text-white flex flex-col justify-center space-y-2 translate-y-8">
                  <HeartPulse className="w-10 h-10 text-blue-300 mb-4" />
                  <div className="text-3xl font-bold">1L+</div>
                  <div className="text-sm font-medium text-blue-200">Lives Supported</div>
               </div>
               <div className="bg-[#16A34A] p-8 rounded-2xl text-white flex flex-col justify-center space-y-2">
                  <Award className="w-10 h-10 text-green-200 mb-4" />
                  <div className="text-3xl font-bold">₹500Cr+</div>
                  <div className="text-sm font-medium text-green-100">Relief Disbursed</div>
               </div>
               <div className="col-span-2 bg-slate-100 border border-slate-200 p-8 rounded-2xl flex items-center justify-between">
                  <div>
                     <h4 className="font-bold text-[#0F172A] mb-1">View Full Scheme Details</h4>
                     <p className="text-sm text-slate-500 font-medium">Read eligibility criteria & rules.</p>
                  </div>
                  <Link to="/about-scheme" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0B3D91] shadow-sm hover:bg-[#0B3D91] hover:text-white transition-colors">
                     <ArrowRight className="w-5 h-5" />
                  </Link>
               </div>
            </motion.div>
         </div>
      </section>

      {/* COMPENSATION CATEGORIES */}
      <section className="py-20 px-6 bg-[#0B3D91] text-white">
         <div className="max-w-[1240px] mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">Applicable Compensation Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                 { title: "Road Traffic Accidents", icon: MapPin },
                 { title: "Hit & Run Incidents", icon: AlertTriangle },
                 { title: "Workplace Disasters", icon: Briefcase },
                 { title: "Public Transport", icon: Globe },
                 { title: "Natural Calamities", icon: Zap },
                 { title: "Railway Accidents", icon: Activity },
                 { title: "Construction Sites", icon: ShieldCheck },
                 { title: "Others", icon: HelpCircle },
               ].map((cat, i) => (
                  <div key={i} className="bg-white/10 hover:bg-white/20 border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center gap-4 transition-all cursor-pointer">
                     <cat.icon className="w-8 h-8 text-[#16A34A]" />
                     <span className="font-semibold text-sm">{cat.title}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* LATEST GOVERNMENT ANNOUNCEMENTS & FAQ */}
      <section className="py-20 px-6">
         <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* ANNOUNCEMENTS */}
            <motion.div variants={itemVariants} className="space-y-6">
               <h2 className="text-2xl font-bold text-[#0F172A] flex items-center gap-3">
                  <Bell className="w-6 h-6 text-[#EA580C]" /> Latest Announcements
               </h2>
               <div className="space-y-4">
                  {[
                     { date: "Oct 12, 2026", title: "Notification for enhanced Hit and Run compensation to Rs 2 Lakhs." },
                     { date: "Sep 28, 2026", title: "Integration of Medical portals for swift digital injury verification." },
                     { date: "Aug 15, 2026", title: "Launch of dedicated district-wise fast-track tribunals." },
                  ].map((news, i) => (
                     <div key={i} className="flex gap-4 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                        <div className="w-16 shrink-0 pt-1 text-xs font-bold text-slate-400 group-hover:text-[#0B3D91] transition-colors">{news.date}</div>
                        <div>
                           <p className="font-medium text-[#0F172A] text-sm group-hover:underline">{news.title}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </motion.div>

            {/* FAQ PREVIEW */}
            <motion.div variants={itemVariants} className="space-y-6">
               <h2 className="text-2xl font-bold text-[#0F172A] flex items-center gap-3">
                  <HelpCircle className="w-6 h-6 text-[#16A34A]" /> Frequently Asked Questions
               </h2>
               <div className="space-y-4">
                  {[
                     { q: "Who is eligible to apply for relief?", a: "The victim or their legal heir/dependent can apply..." },
                     { q: "What documents are required?", a: "FIR Copy, Medical Certificate, Identity Proof, and Bank details..." },
                     { q: "How long does processing take?", a: "Typically 15-30 days depending on official verification speeds." }
                  ].map((faq, i) => (
                     <div key={i} className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                        <h4 className="font-bold text-[#0B3D91] text-sm mb-2">{faq.q}</h4>
                        <p className="text-slate-600 text-sm font-medium">{faq.a}</p>
                     </div>
                  ))}
               </div>
               <Link to="/faq" className="text-sm font-bold text-[#0B3D91] hover:text-[#16A34A] inline-flex items-center gap-2">View All FAQ <ArrowRight className="w-4 h-4" /></Link>
            </motion.div>
         </div>
      </section>

    </motion.div>
  );
}

// CheckCircle icon wrapper for the list
function CheckCircle(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
