import { useState } from 'react';
import { 
  CircleHelp, ChevronDown, ChevronUp, FileText, ShieldCheck, 
  CreditCard, Info, PlusCircle, CheckCircle, Search, Mail, 
  Shield, Activity, Globe, ArrowRight, Smartphone, MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      question: "What is the GovRelief Digital Accidental Registry?",
      answer: "GovRelief is an integrated national digital platform designed for high-integrity, transparent processing of accidental financial compensation. We ensure zero-leakage delivery of relief funds to verified citizen nodes.",
      icon: ShieldCheck
    },
    {
      question: "Who is eligible for National Relief Mandates?",
      answer: "Registered nominees and immediate next-of-kin of individuals affected by fatal road, railway, or natural calamities are eligible. Eligibility is cross-verified against state-level nodal guidelines.",
      icon: Info
    },
    {
      question: "Which dossiers are required for a Hub Filing?",
      answer: "The registry requires four primary electronic dossiers: 1. Death Certificate Hub. 2. Nodal Police FIR. 3. Identity Verification Node (Aadhaar). 4. Active Recipient Bank Registry Node.",
      icon: FileText
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-16 py-10"
    >
      
      {/* SECTION: EMERALD FAQ HEADER */}
      <div className="bg-white border border-slate-100 rounded-[2.5rem] p-12 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-2xl shadow-green-900/5 group border-t-4 border-t-[#138808]">
         <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-40 group-hover:opacity-100 transition-opacity"></div>
         <div className="space-y-4 max-w-lg">
            <h1 className="text-3xl font-black text-[#1a5336] uppercase tracking-tight leading-none">Citizen Aide <span className="text-[#138808]">Registry Hub</span></h1>
            <p className="text-[11px] font-black text-slate-300 uppercase tracking-[0.4em] leading-relaxed opacity-60">"Unified National Support Node for Accidental Compensation Portfolio Guidelines"</p>
         </div>
         <HelpCircle className="w-16 h-16 text-[#138808] opacity-20 transform -rotate-12 group-hover:rotate-0 transition-all" />
      </div>

      {/* SECTION: EMERALD SEARCH HUB */}
      <div className="relative group">
         <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-200 group-focus-within:text-[#138808] transition-colors" />
         <input 
            type="text" 
            placeholder="SEARCH NATIONAL RELIEF GUIDELINES..." 
            className="w-full bg-white border border-slate-100 rounded-full px-16 py-6 text-[11px] font-black uppercase tracking-widest text-slate-900 shadow-2xl shadow-green-900/5 focus:ring-4 focus:ring-green-50 transition-all outline-none placeholder:text-slate-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
         />
      </div>

      {/* SECTION: ACCORDION REGISTRY HUB */}
      <div className="space-y-8">
         {filteredFaqs.map((faq, idx) => (
           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             key={idx} 
             className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-2xl shadow-green-900/5 group/faq"
           >
             <button 
               onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
               className="w-full px-10 py-8 flex items-center justify-between text-left group-hover/faq:bg-slate-50/50 transition-colors"
             >
               <div className="flex items-center gap-6">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${openIndex === idx ? 'bg-[#138808] text-white rotate-6' : 'bg-slate-50 text-slate-300 group-hover/faq:scale-110'}`}>
                    <faq.icon className="w-5 h-5" />
                 </div>
                 <span className="text-[13px] font-black text-[#1a5336] uppercase tracking-tight opacity-80">{faq.question}</span>
               </div>
               {openIndex === idx ? <ChevronUp className="w-6 h-6 text-[#138808]" /> : <ChevronDown className="w-6 h-6 text-slate-200" />}
             </button>
             
             <AnimatePresence>
               {openIndex === idx && (
                 <motion.div 
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: "auto", opacity: 1 }}
                   exit={{ height: 0, opacity: 0 }}
                   className="overflow-hidden bg-slate-50/30"
                 >
                   <div className="px-10 pb-10 pt-4 border-t border-slate-50">
                     <p className="text-[12px] text-slate-500 font-bold leading-relaxed tracking-wider uppercase border-l-4 border-[#138808] pl-6 opacity-70">"{faq.answer}"</p>
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>
           </motion.div>
         ))}
      </div>

      {/* SECTION: EMERALD HELP TICKET HUB */}
      <div className="bg-[#1a5336] text-white rounded-[3rem] p-12 overflow-hidden relative group border-4 border-white shadow-2xl shadow-green-900/20">
         <div className="absolute top-0 right-0 w-80 h-80 bg-green-800/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
         <div className="max-w-2xl mx-auto flex flex-col items-center text-center gap-10 relative z-10">
            <div className="w-16 h-16 bg-[#138808] text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-all">
               <MessageSquare className="w-8 h-8" />
            </div>
            <div className="space-y-4">
               <h2 className="text-2xl font-black uppercase tracking-tight leading-none">Ministerial Dispute Registry Hub</h2>
               <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] leading-relaxed">"Access 24/7 technical audit support for the unified accidental relief nodal port. Zero-leakage citizen support v4.4"</p>
            </div>
            <a href="mailto:support@rahatportal.in" className="btn-pill py-5 px-16 bg-white text-[#1a5336] hover:bg-slate-100 shadow-3xl shadow-black/20">
               INITIALIZE SUPPORT HANDSHAKE <Mail className="w-4 h-4" />
            </a>
            <div className="flex gap-10 pt-4 opacity-10">
               <Globe className="w-6 h-6" />
               <Smartphone className="w-6 h-6" />
               <Activity className="w-6 h-6" />
            </div>
         </div>
      </div>

    </motion.div>
  );
}
