import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, ShieldCheck, MapPin, Briefcase, Calendar, 
  User, Database, Upload, Send, ChevronRight, AlertCircle, Phone, Activity, HeartPulse, Hospital, AlertTriangle, IndianRupee, FileCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ClaimForm() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    victimName: '',
    applicantRelation: 'Self',
    mobile: '',
    address: '',
    district: '',
    state: '',

    accidentType: 'Road Traffic Accident',
    accidentDate: '',
    location: '',
    policeStation: '',
    firNumber: '',
    vehicleDetails: '',
    hospitalName: '',
    injurySeverity: 'Minor',

    docs: {
      firCopy: '',
      hospitalReport: '',
      deathCertificate: '',
      disabilityCertificate: '',
      vehicleProof: '',
      identityProof: '',
      bankPassbook: '',
      accidentPhotos: ''
    },

    estimatedAmount: '',
    medicalExpenses: '',
    lossOfIncome: '',
    insuranceAmount: '',
    reliefRequest: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const idToken = await user.getIdToken();
      // Assume the backend is somewhat flexible or will be updated mapping fields. Currently creating generic Claim.
      await axios.post('http://localhost:5000/api/claims/create', { ...formData }, {
        headers: { Authorization: `Bearer ${idToken}` }
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to submit the claim.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));
  const handleChange = (field, value) => {
    setFormData(prev => {
      if(field.includes('.')) {
        const [parent, child] = field.split('.');
        return { ...prev, [parent]: { ...prev[parent], [child]: value } };
      }
      return { ...prev, [field]: value };
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  const steps = [
    { num: 1, label: "Personal Details", icon: User },
    { num: 2, label: "Accident Details", icon: AlertTriangle },
    { num: 3, label: "Documents", icon: Upload },
    { num: 4, label: "Compensation", icon: IndianRupee },
    { num: 5, label: "Review & Submit", icon: FileCheck }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* FORM HEADER */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-sm">
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60"></div>
         <div className="space-y-4 max-w-lg z-10">
            <h2 className="text-3xl font-bold text-[#0F172A] leading-tight">Claim <span className="text-[#0B3D91]">Submission</span></h2>
            <p className="text-sm font-medium text-slate-500 leading-relaxed">
               Please fill out the multi-step compensation form with utmost accuracy. Provide valid documents for faster verification.
            </p>
         </div>
         <div className="flex bg-slate-50 border border-slate-200 rounded-xl p-2 gap-2 shadow-inner z-10">
            {steps.map((s) => (
              <div key={s.num} className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${step === s.num ? 'bg-[#0B3D91] text-white shadow-md' : step > s.num ? 'bg-blue-100/50 text-[#0B3D91]' : 'text-slate-400'}`}>
                 <span className="text-xs font-bold">{s.num}.</span> {step === s.num && <span className="text-xs font-semibold hidden md:inline">{s.label}</span>}
              </div>
            ))}
         </div>
      </div>

      <form onSubmit={step === 5 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }} className="space-y-8">
         <AnimatePresence mode="wait">
            
            {/* STEP 1: Personal Details */}
            {step === 1 && (
              <motion.div key="step1" variants={containerVariants} initial="hidden" animate="visible" exit={{ opacity: 0, x: -20 }} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-[#0B3D91]"></div>
                 <div className="flex items-center gap-3 text-[#0F172A] border-b border-slate-100 pb-4">
                    <User className="w-5 h-5 text-[#0B3D91]" />
                    <h3 className="text-lg font-bold">Step 1: Personal Details</h3>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Victim Name</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.victimName} onChange={(e) => handleChange('victimName', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Applicant Relation</label>
                       <select className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" value={formData.applicantRelation} onChange={(e) => handleChange('applicantRelation', e.target.value)}>
                         <option>Self</option>
                         <option>Spouse</option>
                         <option>Child</option>
                         <option>Parent</option>
                         <option>Other Legal Heir</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Mobile Number</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="tel" value={formData.mobile} onChange={(e) => handleChange('mobile', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Full Address</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.address} onChange={(e) => handleChange('address', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">District</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.district} onChange={(e) => handleChange('district', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">State</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.state} onChange={(e) => handleChange('state', e.target.value)} />
                    </div>
                 </div>
              </motion.div>
            )}

            {/* STEP 2: Accident Details */}
            {step === 2 && (
              <motion.div key="step2" variants={containerVariants} initial="hidden" animate="visible" exit={{ opacity: 0, x: -20 }} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-[#EA580C]"></div>
                 <div className="flex items-center gap-3 text-[#0F172A] border-b border-slate-100 pb-4">
                    <AlertTriangle className="w-5 h-5 text-[#EA580C]" />
                    <h3 className="text-lg font-bold">Step 2: Accident Details</h3>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Accident Type</label>
                       <select className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" value={formData.accidentType} onChange={(e) => handleChange('accidentType', e.target.value)}>
                         <option>Road Traffic Accident</option>
                         <option>Workplace Incident</option>
                         <option>Natural Calamity</option>
                         <option>Hit and Run</option>
                         <option>Public Transport Incident</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Date of Accident</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="date" value={formData.accidentDate} onChange={(e) => handleChange('accidentDate', e.target.value)} />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                       <label className="block text-sm font-bold text-slate-700 mb-1">Location of Accident</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.location} onChange={(e) => handleChange('location', e.target.value)} placeholder="Exact street / landmark" />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Police Station Jurisdiction</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.policeStation} onChange={(e) => handleChange('policeStation', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">FIR Number</label>
                       <input className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.firNumber} onChange={(e) => handleChange('firNumber', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Vehicle Details (If applicable)</label>
                       <input className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.vehicleDetails} onChange={(e) => handleChange('vehicleDetails', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Hospital Name</label>
                       <input className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="text" value={formData.hospitalName} onChange={(e) => handleChange('hospitalName', e.target.value)} />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                       <label className="block text-sm font-bold text-slate-700 mb-1">Injury Severity</label>
                       <select className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" value={formData.injurySeverity} onChange={(e) => handleChange('injurySeverity', e.target.value)}>
                         <option>Minor</option>
                         <option>Disability (Temporary)</option>
                         <option>Disability (Permanent)</option>
                         <option>Death</option>
                       </select>
                    </div>
                 </div>
              </motion.div>
            )}

            {/* STEP 3: Upload Documents */}
            {step === 3 && (
              <motion.div key="step3" variants={containerVariants} initial="hidden" animate="visible" exit={{ opacity: 0, x: -20 }} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-[#16A34A]"></div>
                 <div className="flex items-center gap-3 text-[#0F172A] border-b border-slate-100 pb-4">
                    <Upload className="w-5 h-5 text-[#16A34A]" />
                    <h3 className="text-lg font-bold">Step 3: Upload Documents</h3>
                 </div>
                 <p className="text-sm text-slate-500 font-medium -mt-4">Please upload valid scanned copies (PDF/JPG/PNG, Max 5MB). Providing URLs for this demo.</p>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.keys(formData.docs).map((docKey) => (
                      <div key={docKey}>
                        <label className="block text-sm font-bold text-slate-700 mb-1 capitalize">{docKey.replace(/([A-Z])/g, ' $1').trim()}</label>
                        <input className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="url" placeholder="Paste document URL" value={formData.docs[docKey]} onChange={(e) => handleChange(`docs.${docKey}`, e.target.value)} />
                      </div>
                    ))}
                 </div>
              </motion.div>
            )}

            {/* STEP 4: Compensation Details */}
            {step === 4 && (
              <motion.div key="step4" variants={containerVariants} initial="hidden" animate="visible" exit={{ opacity: 0, x: -20 }} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-[#0B3D91]"></div>
                 <div className="flex items-center gap-3 text-[#0F172A] border-b border-slate-100 pb-4">
                    <IndianRupee className="w-5 h-5 text-[#0B3D91]" />
                    <h3 className="text-lg font-bold">Step 4: Compensation Details</h3>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Total Estimated Amount (INR)</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="number" value={formData.estimatedAmount} onChange={(e) => handleChange('estimatedAmount', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Medical Expenses Incurred</label>
                       <input required className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="number" value={formData.medicalExpenses} onChange={(e) => handleChange('medicalExpenses', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Loss of Income Estimated</label>
                       <input className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="number" value={formData.lossOfIncome} onChange={(e) => handleChange('lossOfIncome', e.target.value)} />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Insurance Amount Receivable</label>
                       <input className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all" type="number" value={formData.insuranceAmount} onChange={(e) => handleChange('insuranceAmount', e.target.value)} />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                       <label className="block text-sm font-bold text-slate-700 mb-1">Government Relief Request (Remarks)</label>
                       <textarea className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91] outline-none transition-all h-24 resize-none" value={formData.reliefRequest} onChange={(e) => handleChange('reliefRequest', e.target.value)} placeholder="Provide any additional reasoning for relief request..."></textarea>
                    </div>
                 </div>
              </motion.div>
            )}

            {/* STEP 5: Review + Submit */}
            {step === 5 && (
              <motion.div key="step5" variants={containerVariants} initial="hidden" animate="visible" exit={{ opacity: 0, x: -20 }} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-[#0F172A]"></div>
                 <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3 text-[#0F172A]">
                      <FileCheck className="w-5 h-5 text-[#0F172A]" />
                      <h3 className="text-lg font-bold">Step 5: Review & Submit</h3>
                    </div>
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">Final Preview</span>
                 </div>
                 
                 {error && (
                   <div className="p-4 bg-red-50 border-l-4 border-red-600 text-red-600 text-sm font-bold flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" /> {error}
                   </div>
                 )}

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                    <div className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                       <h4 className="font-bold text-[#0B3D91] border-b border-slate-200 pb-2">Personal Details</h4>
                       <p><span className="text-slate-500 font-medium w-1/3 inline-block">Victim Name:</span> <span className="font-bold">{formData.victimName || "—"}</span></p>
                       <p><span className="text-slate-500 font-medium w-1/3 inline-block">Mobile:</span> <span className="font-bold">{formData.mobile || "—"}</span></p>
                       <p><span className="text-slate-500 font-medium w-1/3 inline-block">State/District:</span> <span className="font-bold">{formData.state}/{formData.district || "—"}</span></p>
                    </div>
                    
                    <div className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                       <h4 className="font-bold text-[#EA580C] border-b border-slate-200 pb-2">Accident Details</h4>
                       <p><span className="text-slate-500 font-medium w-1/3 inline-block">Type:</span> <span className="font-bold">{formData.accidentType || "—"}</span></p>
                       <p><span className="text-slate-500 font-medium w-1/3 inline-block">Date:</span> <span className="font-bold">{formData.accidentDate || "—"}</span></p>
                       <p><span className="text-slate-500 font-medium w-1/3 inline-block">Severity:</span> <span className="font-bold">{formData.injurySeverity || "—"}</span></p>
                    </div>

                    <div className="col-span-1 md:col-span-2 space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                       <h4 className="font-bold text-[#16A34A] border-b border-slate-200 pb-2">Compensation Request</h4>
                       <p><span className="text-slate-500 font-medium w-1/4 inline-block">Est Amount:</span> <span className="font-bold">₹{formData.estimatedAmount || "0"}</span></p>
                       <p><span className="text-slate-500 font-medium w-1/4 inline-block">Medical Expense:</span> <span className="font-bold">₹{formData.medicalExpenses || "0"}</span></p>
                    </div>
                 </div>
              </motion.div>
            )}
         </AnimatePresence>

         {/* NAVIGATION BUTTONS */}
         <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            {step > 1 ? (
              <button type="button" onClick={prevStep} className="px-6 py-3 border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                Previous
              </button>
            ) : (
              <button type="button" className="px-6 py-3 border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                Save Draft
              </button>
            )}
            
            {step < 5 ? (
              <button type="submit" className="px-8 py-3 bg-[#0B3D91] text-white font-bold rounded-lg hover:bg-[#0F172A] transition-colors shadow-md">
                Next
              </button>
            ) : (
              <button disabled={loading} type="submit" className="px-10 py-3 bg-[#16A34A] text-white font-bold rounded-lg hover:bg-green-700 transition-colors shadow-md shadow-green-900/20 flex items-center gap-2">
                {loading ? 'Submitting...' : 'Submit Claim'} <Send className="w-4 h-4 hidden sm:block" />
              </button>
            )}
         </div>
      </form>
    </div>
  );
}
