import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, FileText, CheckCircle, Clock, Users, Landmark,
  AlertTriangle, BookOpen, ChevronRight, ArrowRight, MapPin,
  Scale, Building2, Stethoscope, Car, Train, Zap
} from 'lucide-react';

const timeline = [
  { day: '0', label: 'Claim Submitted', color: '#1A73E8', desc: 'Application received and acknowledgment sent.' },
  { day: '1–3', label: 'Document Verification', color: '#7C3AED', desc: 'Uploaded documents verified by system.' },
  { day: '4–10', label: 'Police Verification', color: '#EA580C', desc: 'FIR copy and police report verified by Police Officer.' },
  { day: '11–20', label: 'Medical Review', color: '#16A34A', desc: 'Death/Disability certificate reviewed by Medical Officer.' },
  { day: '21–30', label: 'Revenue Officer Review', color: '#0B3D91', desc: 'District Revenue Officer reviews all evidence.' },
  { day: '31–45', label: 'Treasury Processing', color: '#6B21A8', desc: 'Payment order issued and sent to Treasury.' },
  { day: '46–60', label: 'Compensation Released', color: '#16A34A', desc: 'Amount credited directly to nominee bank account.' },
];

const departments = [
  { name: 'Ministry of Road Transport & Highways', role: 'Policy & Oversight', icon: Building2, color: '#0B3D91' },
  { name: 'National Highways Authority of India (NHAI)', role: 'Highway Accident Claims', icon: Car, color: '#1A73E8' },
  { name: 'Indian Railways / Ministry of Railways', role: 'Railway Accident Claims', icon: Train, color: '#16A34A' },
  { name: 'State Transport Corporations', role: 'State Bus Accidents', icon: Car, color: '#EA580C' },
  { name: 'District Revenue Officer (DRO)', role: 'Claim Verification', icon: Scale, color: '#7C3AED' },
  { name: 'State Police Department', role: 'FIR Verification', icon: ShieldCheck, color: '#0891B2' },
  { name: 'Government Medical Officers', role: 'Medical Certificate Verification', icon: Stethoscope, color: '#16A34A' },
  { name: 'State Treasury Department', role: 'Compensation Payment', icon: Landmark, color: '#EA580C' },
];

const documents = [
  'FIR Copy from the concerned police station',
  'Death Certificate (if fatal accident)',
  'Disability Certificate from authorized medical officer',
  'Aadhaar Card / Voter ID (identity proof)',
  'Passbook / Cancelled Cheque (bank details)',
  'Accident photographs',
  'Vehicle registration certificate (if applicable)',
  'Hospital / Medical treatment records',
  'Income certificate (for some schemes)',
  'Legal heir certificate (for family claims)',
];

const AboutScheme = () => {
  const [activeTab, setActiveTab] = useState('objectives');

  const tabs = [
    { id: 'objectives', label: 'Objectives' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'documents', label: 'Documents' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'departments', label: 'Departments' },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', padding: '56px 0', marginBottom: '0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Home</Link>
            <ChevronRight size={12} color="rgba(255,255,255,0.4)" />
            <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>About Scheme</span>
          </div>
          <h1 style={{ fontSize: '36px', fontWeight: '800', color: 'white', marginBottom: '12px' }}>About the Scheme</h1>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.75)', maxWidth: '600px', lineHeight: '1.7' }}>
            Comprehensive information about the Government Accident Compensation & Relief scheme — objectives, eligibility, required documents, and the complete claim process.
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ background: 'white', borderBottom: '1px solid #E2E8F0', position: 'sticky', top: '64px', zIndex: 30 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', gap: '0', overflowX: 'auto' }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              style={{ padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '700', color: activeTab === tab.id ? '#0B3D91' : '#6B7280', borderBottom: activeTab === tab.id ? '2px solid #0B3D91' : '2px solid transparent', whiteSpace: 'nowrap', transition: 'all 0.15s ease' }}
            >{tab.label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 1.5rem 80px' }}>
        
        {/* Objectives Tab */}
        {activeTab === 'objectives' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', alignItems: 'start' }}>
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', marginBottom: '16px' }}>Scheme Objectives</h2>
                <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: '1.8', marginBottom: '24px' }}>
                  The Government Accident Compensation & Relief Portal is a centralized national platform established under the Ministry of Road Transport & Highways to streamline the ex-gratia compensation process for accident victims and their families across India.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { title: 'Provide Financial Relief', desc: 'Ensure timely ex-gratia compensation to accident victims or their legal heirs through Direct Benefit Transfer (DBT).' },
                    { title: 'Digitize Claim Process', desc: 'Replace manual paper-based claims with a fully digital, transparent, and secure online system.' },
                    { title: 'Multi-Stage Verification', desc: 'Ensure genuine claims through multi-department verification — police, medical, and revenue officer stages.' },
                    { title: 'State-Wise Coverage', desc: 'Cover all states and union territories with state-specific and central compensation schemes.' },
                    { title: 'Reduce Processing Time', desc: 'Target 60-day claim settlement cycle from submission to fund disbursement.' },
                  ].map((obj, i) => (
                    <div key={i} style={{ display: 'flex', gap: '16px', padding: '20px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
                      <div style={{ width: '36px', height: '36px', background: '#EFF6FF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <CheckCircle size={18} color="#1A73E8" />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A', marginBottom: '4px' }}>{obj.title}</h3>
                        <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: '1.6' }}>{obj.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: '#0B3D91', borderRadius: '16px', padding: '28px', color: 'white' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px' }}>Quick Stats</h3>
                  {[
                    { label: 'States Covered', value: '28+' },
                    { label: 'Active Schemes', value: '12+' },
                    { label: 'Claim Settlement', value: '60 days' },
                    { label: 'Max Compensation', value: '₹8 Lakh' },
                  ].map((s, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{s.label}</span>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>{s.value}</span>
                    </div>
                  ))}
                </div>
                <Link to="/citizen/submit-claim" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px', background: '#16A34A', color: 'white', borderRadius: '12px', fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
                  Apply for Compensation <ArrowRight size={16} />
                </Link>
                <Link to="/track-claim" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px', background: 'white', border: '2px solid #0B3D91', color: '#0B3D91', borderRadius: '12px', fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
                  Track Existing Claim
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Eligibility Tab */}
        {activeTab === 'eligibility' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', marginBottom: '8px' }}>Eligibility Criteria</h2>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '32px' }}>Who can apply for accident compensation under government schemes</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {[
                { title: 'Legal Heirs of Deceased', desc: 'Spouse, children, parents, or siblings of a person who died in an accident.', eligible: true, icon: Users },
                { title: 'Injured Accident Victims', desc: 'Persons who suffered permanent disability or serious injuries in an accident.', eligible: true, icon: Stethoscope },
                { title: 'Vehicle Accident Victims', desc: 'Passengers or pedestrians involved in road accidents including bus, car, bike collisions.', eligible: true, icon: Car },
                { title: 'Railway Accident Victims', desc: 'Passengers with valid tickets or platform passes affected by train accidents.', eligible: true, icon: Train },
                { title: 'Workplace Accident Victims', desc: 'Employees injured in industrial/workplace accidents (supplementary to ESIC where not covered).', eligible: true, icon: Building2 },
                { title: 'Foreign Nationals', desc: 'Foreign tourists or nationals are generally not eligible under domestic schemes.', eligible: false, icon: AlertTriangle },
              ].map((e, i) => {
                const Icon = e.icon;
                return (
                  <div key={i} style={{ padding: '24px', background: e.eligible ? '#F0FDF4' : '#FEF2F2', border: `1px solid ${e.eligible ? '#BBF7D0' : '#FECACA'}`, borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                      <Icon size={20} color={e.eligible ? '#16A34A' : '#DC2626'} />
                      <span style={{ fontSize: '11px', fontWeight: '700', color: e.eligible ? '#16A34A' : '#DC2626', background: e.eligible ? '#DCFCE7' : '#FEE2E2', padding: '3px 10px', borderRadius: '100px' }}>
                        {e.eligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A', marginBottom: '8px' }}>{e.title}</h3>
                    <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: '1.6' }}>{e.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', marginBottom: '8px' }}>Required Documents</h2>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '32px' }}>Prepare these documents before starting your application</p>
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              {documents.map((doc, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '18px 24px', borderBottom: i < documents.length - 1 ? '1px solid #F1F3F4' : 'none', background: i % 2 === 0 ? 'white' : '#FAFBFC' }}>
                  <div style={{ width: '28px', height: '28px', background: '#EFF6FF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '11px', fontWeight: '800', color: '#1A73E8' }}>{i + 1}</div>
                  <div style={{ flex: 1, fontSize: '14px', fontWeight: '500', color: '#0F172A' }}>{doc}</div>
                  <FileText size={16} color="#94A3B8" />
                </div>
              ))}
            </div>
            <div style={{ marginTop: '24px', padding: '20px', background: '#FFF7ED', border: '1px solid #FDBA74', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <AlertTriangle size={18} color="#EA580C" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#EA580C', marginBottom: '4px' }}>Important Note</div>
                <div style={{ fontSize: '13px', color: '#92400E', lineHeight: '1.6' }}>All documents must be self-attested and in PDF, PNG, or JPEG format (max 5MB each). Uploading false documents is a criminal offense under IPC Section 471.</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', marginBottom: '8px' }}>Claim Processing Timeline</h2>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '40px' }}>Standard 60-day processing cycle from submission to disbursement</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {timeline.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', paddingBottom: i < timeline.length - 1 ? '32px' : '0', position: 'relative' }}>
                  {i < timeline.length - 1 && (
                    <div style={{ position: 'absolute', left: '19px', top: '40px', bottom: '0', width: '2px', background: 'linear-gradient(to bottom, ' + step.color + ', #E2E8F0)', zIndex: 0 }} />
                  )}
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
                    <span style={{ fontSize: '12px', fontWeight: '800', color: 'white' }}>{i + 1}</span>
                  </div>
                  <div style={{ flex: 1, padding: '8px 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                      <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0F172A' }}>{step.label}</h3>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: step.color, background: step.color + '15', padding: '3px 10px', borderRadius: '100px' }}>Day {step.day}</span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: '1.6' }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Departments Tab */}
        {activeTab === 'departments' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', marginBottom: '8px' }}>Government Departments Involved</h2>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '32px' }}>Multiple departments work together to process your claim</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {departments.map((dept, i) => {
                const Icon = dept.icon;
                return (
                  <div key={i} style={{ padding: '24px', background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{ width: '44px', height: '44px', background: dept.color + '15', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={20} color={dept.color} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A', marginBottom: '4px', lineHeight: '1.4' }}>{dept.name}</h3>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: dept.color, background: dept.color + '15', padding: '2px 8px', borderRadius: '100px' }}>{dept.role}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AboutScheme;
