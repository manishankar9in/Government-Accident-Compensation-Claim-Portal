import { useState } from 'react';
import { Search, MapPin, FileCheck2, Briefcase, ChevronRight, CheckCircle2, CircleDashed, ShieldCheck, CreditCard, Crosshair } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrackClaim() {
  const [searchType, setSearchType] = useState('claimId');
  const [searchValue, setSearchValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [trackingData, setTrackingData] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      if(searchValue === '123') {
         setTrackingData({
           id: "CLAIM-123",
           applicant: "Ravi Kumar",
           statusIndex: 3, // Out of 8 statuses
           remarks: "FIR Verified. Pending Medical Officer Review.",
           expectedNext: "Final Review by Medical Board",
           issues: "Please upload a clearer copy of the Disability Certificate."
         });
      } else {
         setError('No claim found with the provided details.');
         setTrackingData(null);
      }
    }, 1200);
  };

  const statuses = [
    { id: 0, label: "Submitted", icon: FileCheck2 },
    { id: 1, label: "Under Verification", icon: Search },
    { id: 2, label: "Police Approved", icon: ShieldCheck },
    { id: 3, label: "Medical Approved", icon: Crosshair },
    { id: 4, label: "Officer Review", icon: Briefcase },
    { id: 5, label: "Treasury Processing", icon: CreditCard },
    { id: 6, label: "Compensation Released", icon: CheckCircle2 },
    { id: 7, label: "Closed", icon: CheckCircle2 }
  ];

  return (
    <div className="max-w-[1000px] mx-auto space-y-12 pb-16">
      
      {/* HEADER */}
      <div className="bg-[#0B3D91] text-white rounded-2xl p-10 shadow-lg text-center relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl opacity-60"></div>
         <h2 className="text-3xl font-bold mb-4 relative z-10">Track Claim Status</h2>
         <p className="text-blue-200 font-medium relative z-10">Monitor the real-time timeline of your compensation claim across various departmental stages.</p>
      </div>

      {/* SEARCH BOX */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
         <form onSubmit={handleTrack} className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1 w-full space-y-2">
               <label className="text-sm font-bold text-slate-700">Track By</label>
               <select className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-2 focus:ring-[#0B3D91] outline-none" value={searchType} onChange={e => setSearchType(e.target.value)}>
                 <option value="claimId">Claim ID</option>
                 <option value="mobile">Mobile Number</option>
                 <option value="otp">OTP Verification</option>
               </select>
            </div>
            <div className="flex-[2] w-full space-y-2">
               <label className="text-sm font-bold text-slate-700">Enter Details</label>
               <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input required type="text" className="w-full border border-slate-200 rounded-lg p-3 pl-12 bg-slate-50 focus:ring-2 focus:ring-[#0B3D91] outline-none" placeholder={searchType === 'claimId' ? "e.g. CLAIM-12345" : "e.g. 9876543210"} value={searchValue} onChange={e => setSearchValue(e.target.value)} />
               </div>
            </div>
            <div className="w-full md:w-auto self-end mt-4 md:mt-0">
               <button disabled={loading} type="submit" className="w-full md:w-auto px-8 py-3 bg-[#16A34A] text-white font-bold rounded-lg hover:bg-green-700 transition shadow-md whitespace-nowrap disabled:bg-slate-400">
                 {loading ? 'Searching...' : 'Track Now'}
               </button>
            </div>
         </form>
         {error && <div className="mt-4 p-4 bg-red-50 text-red-600 border border-red-100 rounded-lg text-sm font-bold">{error}</div>}
      </div>

      {/* TRACKING TIMELINE RESULT */}
      <AnimatePresence>
         {trackingData && (
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-6 gap-4">
                 <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Claim Registry ID</span>
                    <h3 className="text-2xl font-black text-[#0B3D91] mt-1">{trackingData.id}</h3>
                 </div>
                 <div className="text-right">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Applicant</span>
                    <h4 className="text-lg font-bold text-[#0F172A] mt-1">{trackingData.applicant}</h4>
                 </div>
              </div>

              {/* TIMELINE UI */}
              <div className="relative">
                 <div className="absolute left-[20px] md:left-8 top-4 bottom-4 w-0.5 bg-slate-100"></div>
                 {statuses.map((s, i) => {
                    const isCompleted = trackingData.statusIndex > i;
                    const isCurrent = trackingData.statusIndex === i;
                    return (
                       <div key={i} className="flex gap-6 relative mb-8 last:mb-0">
                          <div className={`w-10 h-10 md:w-16 md:h-16 shrink-0 rounded-full flex items-center justify-center relative z-10 transition-all ${isCompleted ? 'bg-[#16A34A] text-white shadow-md' : isCurrent ? 'bg-[#EA580C] text-white shadow-xl scale-110 ring-4 ring-orange-50' : 'bg-slate-50 border-2 border-slate-200 text-slate-300'}`}>
                             {isCompleted ? <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" /> : isCurrent ? <s.icon className="w-5 h-5 md:w-6 md:h-6" /> : <CircleDashed className="w-5 h-5 md:w-6 md:h-6" />}
                          </div>
                          <div className={`pt-2 md:pt-4 flex-1 ${isCurrent ? 'opacity-100' : isCompleted ? 'opacity-70' : 'opacity-40'}`}>
                             <h4 className={`text-lg font-bold ${isCurrent ? 'text-[#EA580C]' : 'text-[#0F172A]'}`}>{s.label}</h4>
                             {isCurrent && (
                               <div className="mt-4 p-4 bg-orange-50 border border-orange-100 rounded-lg space-y-2">
                                  <p className="text-sm"><strong className="text-orange-900">Current Nodal Action:</strong> <span className="text-orange-800">{trackingData.remarks}</span></p>
                                  <p className="text-sm"><strong className="text-orange-900">Expected Next Step:</strong> <span className="text-orange-800">{trackingData.expectedNext}</span></p>
                                  {trackingData.issues && (
                                     <p className="text-sm pt-2 border-t border-orange-200 mt-2"><strong className="text-red-600">Action Required:</strong> <span className="text-red-600 font-medium">{trackingData.issues}</span></p>
                                  )}
                               </div>
                             )}
                          </div>
                       </div>
                    );
                 })}
              </div>
           </motion.div>
         )}
      </AnimatePresence>

    </div>
  );
}
