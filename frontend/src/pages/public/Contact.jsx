import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, Phone, MapPin, Send, MessageSquare, 
  Globe, Clock, ShieldCheck, Activity, Building2,
  CheckCircle2, AlertCircle, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  const contactNodes = [
    {
      title: "National Helpline Hub",
      value: "1800-11-4555",
      subtitle: "Toll-Free, operational 24/7",
      icon: Phone,
      color: "#1A73E8",
      bg: "#EFF6FF",
      border: "#BFDBFE"
    },
    {
      title: "Official Support Email",
      value: "support@rahatportal.gov.in",
      subtitle: "Expect response within 24 hours",
      icon: Mail,
      color: "#16A34A",
      bg: "#F0FDF4",
      border: "#BBF7D0"
    },
    {
      title: "Ministry Headquarters",
      value: "Transport Bhawan, New Delhi",
      subtitle: "Parliament Street, New Delhi - 110001",
      icon: Building2,
      color: "#EA580C",
      bg: "#FFF7ED",
      border: "#FDBA74"
    }
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0B3D91, #1A73E8)', padding: '48px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Home</Link>
            <ChevronRight size={12} color="rgba(255,255,255,0.4)" />
            <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>Contact Support</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: 'white', marginBottom: '8px' }}>Contact Support Helpdesk</h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>Submit your grievances, queries, or feedback regarding accident ex-gratia claims</p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 1.5rem 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px', alignItems: 'start' }}>
          
          {/* Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {contactNodes.map((node, i) => {
              const Icon = node.icon;
              return (
                <div key={i} style={{ background: 'white', border: `1px solid #E2E8F0`, borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '40px', height: '40px', background: node.bg, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <Icon size={20} color={node.color} />
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#9CA3AF', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '4px' }}>{node.title}</div>
                  <div style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '4px' }}>{node.value}</div>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>{node.subtitle}</div>
                </div>
              );
            })}

            {/* SLA Info */}
            <div style={{ background: '#0F172A', borderRadius: '16px', padding: '24px', color: 'white' }}>
              <ShieldCheck size={32} color="#16A34A" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '15px', fontWeight: '800', marginBottom: '6px', color: 'white' }}>SLA Guarantee</h3>
              <p style={{ fontSize: '12px', color: '#94A3B8', lineHeight: '1.6' }}>
                All technical support tickets are analyzed by our nodal officers within 24 working hours. Claim disputes are forwarded to respective state transport ministries for review.
              </p>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0B3D91' }}>Submit a Support Request</h2>
              <p style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px' }}>Fill in the details below to initiate communication with a relief officer</p>
            </div>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                <div style={{ width: '64px', height: '64px', background: '#E6F4EA', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <CheckCircle2 size={32} color="#16A34A" />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', marginBottom: '8px' }}>Request Registered Successfully</h3>
                <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.6', maxWidth: '420px', margin: '0 auto 24px' }}>
                  Thank you. Your support ticket has been received by our helpdesk. A nodal officer will contact you at your email address shortly.
                </p>
                <button onClick={() => setSubmitted(false)}
                  style={{ padding: '10px 24px', background: '#0B3D91', color: 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer' }}
                >
                  Submit Another Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>YOUR NAME *</label>
                    <input
                      placeholder="e.g. ARJUN KUMAR"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                      style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      placeholder="e.g. arjun@gmail.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      required
                      style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>SUBJECT *</label>
                  <input
                    placeholder="e.g. Delay in claim verification / Document upload issue"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '6px', letterSpacing: '0.04em' }}>DETAILED MESSAGE *</label>
                  <textarea
                    placeholder="Provide full description of your query, including Claim ID if applicable..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    required
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '13px', color: '#0F172A', outline: 'none', fontFamily: 'inherit', minHeight: '150px', boxSizing: 'border-box', resize: 'vertical' }}
                  />
                </div>

                <button type="submit" disabled={loading}
                  style={{ width: '100%', padding: '14px', background: '#0B3D91', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}
                >
                  <Send size={15} /> {loading ? 'Sending Request...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
