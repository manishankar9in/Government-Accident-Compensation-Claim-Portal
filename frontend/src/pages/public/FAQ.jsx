import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Plus, Minus, Search, Mail, Phone, Clock, AlertCircle, ChevronRight } from 'lucide-react';

const faqs = [
  {
    q: "How do I file a compensation claim?",
    a: "First, register for a citizen account using your mobile number and email. Once logged in, go to the Submit Claim page. Fill in the claimant details, relationship to the victim, details of the deceased victim, accident particulars (location, FIR number, date), bank nominee details, and upload mandatory document proofs (Death Certificate, FIR copy, Aadhaar card).",
    category: "Filing Claims"
  },
  {
    q: "Who is eligible to apply for ex-gratia compensation?",
    a: "The immediate next-of-kin or registered legal heir (spouse, children, mother, father, brother, sister) of a victim who lost their life or sustained critical permanent disability in a public transport bus, train, National Highway hit-and-run, or notified workplace accident.",
    category: "Eligibility"
  },
  {
    q: "What documents are mandatory for a claim application?",
    a: "You must upload high-resolution digital copies of: 1. Official Death Certificate of the deceased victim. 2. Police First Information Report (FIR) Copy. 3. Aadhaar Card/identity proof of the nominee claimant. 4. Nominee Bank account proof (passbook front page or canceled check) for DBT transfer.",
    category: "Documents"
  },
  {
    q: "How long does verification take and how do I track it?",
    a: "Verification involves local police verification of the FIR and medical verification of certificates. Standard processing takes 30-60 working days. You can track progress in real-time on our Track Claim page using the unique Claim ID received post-submission.",
    category: "Tracking & Payouts"
  },
  {
    q: "What is the compensation amount for hit-and-run cases?",
    a: "Under the NHAI Solatium Fund / Motor Vehicles Scheme, hit-and-run accident compensation is ₹2,00,000 for fatalities and ₹50,000 for severe injuries.",
    category: "Compensation Rates"
  },
  {
    q: "Can I appeal a rejected claim?",
    a: "Yes. If your claim is marked as 'Rejected' by the nodal officer, review the reasons/remarks left in the portal. You can submit a correction request or contact support at support@rahatportal.gov.in with additional document proofs to request an appeal.",
    category: "Appeals"
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  const categories = ['All', 'Filing Claims', 'Eligibility', 'Documents', 'Tracking & Payouts', 'Appeals'];

  const filtered = faqs.filter(faq => {
    const matchSearch = faq.q.toLowerCase().includes(search.toLowerCase()) || faq.a.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCat === 'All' || faq.category === selectedCat;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', padding: '48px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Home</Link>
            <ChevronRight size={12} color="rgba(255,255,255,0.4)" />
            <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>FAQ Center</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: 'white', marginBottom: '8px' }}>Frequently Asked Questions</h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>Find detailed answers to portal features, eligibility, and timelines</p>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 1.5rem 80px' }}>
        
        {/* Support Helpdesk Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '40px' }}>
          {[
            { title: 'Toll-Free Helpline', value: '1800-11-4555', color: '#16A34A', bg: '#F0FDF4', desc: 'Call 24/7 for filing support' },
            { title: 'Email Assistance', value: 'support@rahatportal.gov.in', color: '#1A73E8', bg: '#EFF6FF', desc: 'Queries answered in 24 hours' },
            { title: 'Office Timings', value: '9:00 AM - 5:30 PM', color: '#EA580C', bg: '#FFF7ED', desc: 'Monday to Friday operational' },
          ].map((h, i) => (
            <div key={i} style={{ padding: '20px', background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#9CA3AF', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '4px' }}>{h.title}</div>
              <div style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', marginBottom: '4px' }}>{h.value}</div>
              <div style={{ fontSize: '11px', color: '#6B7280' }}>{h.desc}</div>
            </div>
          ))}
        </div>

        {/* Filter and Search */}
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              placeholder="Search FAQs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', padding: '12px 12px 12px 36px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', background: '#F8FAFC', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {categories.map(c => (
              <button key={c} onClick={() => setSelectedCat(c)}
                style={{ padding: '6px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', border: `1px solid ${selectedCat === c ? '#0B3D91' : '#E2E8F0'}`, background: selectedCat === c ? '#0B3D91' : 'white', color: selectedCat === c ? 'white' : '#6B7280', transition: 'all 0.15s ease' }}
              >{c}</button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <HelpCircle size={40} color="#E2E8F0" style={{ marginBottom: '12px' }} />
            <p style={{ fontSize: '14px', color: '#6B7280' }}>No matching FAQs found</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map((faq, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden' }}>
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                >
                  <span style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A', paddingRight: '16px' }}>{faq.q}</span>
                  <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: openIndex === i ? '#EFF6FF' : '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #E2E8F0' }}>
                    {openIndex === i ? <Minus size={13} color="#1A73E8" /> : <Plus size={13} color="#6B7280" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '0 20px 18px', fontSize: '13px', color: '#4B5563', lineHeight: '1.7', borderTop: '1px solid #F1F3F4' }}>
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}

        {/* Guidelines */}
        <div style={{ marginTop: '40px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '16px', padding: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#991B1B', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={16} /> Official Fraud Prevention Alert
          </h3>
          <p style={{ fontSize: '12px', color: '#7F1D1D', lineHeight: '1.6' }}>
            Verification officers perform rigorous checks on Aadhaar details, Death Certificates, and police FIR logs. Submitting fraudulent claims is a criminal offense under IPC Section 420 and 468, and will lead to prosecution and permanent blacklisting.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
