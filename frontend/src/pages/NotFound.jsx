import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, ArrowLeft, Terminal, Info, 
  ChevronRight, Activity, Globe, ShieldCheck, ArrowRightCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 py-20 relative overflow-hidden">
      
      {/* AMBIENT OVERLAY */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 blur-[150px] rounded-full -mr-60 -mt-60 animate-pulse-slow"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-green-50/30 blur-[150px] rounded-full -ml-40 -mb-40 animate-pulse-slow"></div>

      <div className="max-w-3xl w-full text-center space-y-16 relative z-10">
        
        {/* ALERT NODE */}
        <div className="space-y-8">
           <motion.div 
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, type: 'spring' }}
              className="w-32 h-32 bg-white text-[#0B3D91] rounded-[3rem] flex items-center justify-center mx-auto border-4 border-slate-50 shadow-2xl group hover:rotate-12 transition-transform duration-700"
            >
              <ShieldAlert className="w-16 h-16" />
           </motion.div>
           <div className="space-y-4">
              <h1 className="text-8xl font-black text-[#0F172A] tracking-tighter uppercase leading-none">404 <span className="text-[#0B3D91]">NODE</span></h1>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] leading-none opacity-80">
                "Fatal Request Clearance Failure: REGISTRY_SYNC_LOST"
              </p>
           </div>
        </div>

        {/* NARRATIVE HUB */}
        <div className="bg-white border border-slate-200 p-14 rounded-[4rem] shadow-2xl shadow-blue-900/5 space-y-10 relative group overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-2 bg-[#0B3D91]"></div>
           <p className="text-[#0B3D91] font-black text-sm tracking-tight leading-relaxed opacity-60 max-w-sm mx-auto uppercase">
             "The requested protocol node or citizen dossier is currently unsynchronized with the national ministerial registry hub. Please verify the URL or return to the main registry portal."
           </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-6">
              <Link to="/">
                 <Button variant="primary" size="lg" className="rounded-2xl px-12 py-5 shadow-2xl shadow-blue-900/10" icon={ArrowLeft}>
                   RESTART HOME NODE
                 </Button>
              </Link>
              <Link to="/about" className="text-[10px] font-black text-slate-300 hover:text-[#0B3D91] uppercase tracking-[0.3em] flex items-center gap-3 transition-all group">
                  Audit Guidelines <ArrowRightCircle className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
           </div>
        </div>

        {/* TECHNICAL AUDIT FOOTER */}
        <div className="pt-20 flex items-center justify-center gap-12 opacity-30 select-none grayscale">
           <div className="flex items-center gap-4">
              <Terminal className="w-5 h-5" /> <span className="text-[9px] font-black uppercase tracking-widest leading-none">REGISTRY: REJECTED</span>
           </div>
           <div className="h-px w-20 bg-slate-200"></div>
           <div className="flex items-center gap-4">
              <Info className="w-5 h-5" /> <span className="text-[9px] font-black uppercase tracking-widest leading-none">ID: PORTAL_GATE_VOID</span>
           </div>
        </div>

      </div>

      <div className="absolute bottom-12 flex flex-col items-center opacity-10 select-none grayscale">
         <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/National_Informatics_Centre_Logo.png" alt="NIC" className="h-10 mb-2" />
         <span className="text-[8px] font-black uppercase tracking-[0.4em] text-slate-900">National Nodal Informatics HUB</span>
      </div>
    </div>
  );
};

export default NotFound;
