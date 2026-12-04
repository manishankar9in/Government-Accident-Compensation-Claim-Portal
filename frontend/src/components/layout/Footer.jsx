import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] text-white pt-20 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#16A34A] via white to-[#16A34A]"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          <div className="space-y-6">
            <div className="text-2xl font-black tracking-tighter leading-none">
              AccidentRelief<span className="text-[#16A34A]">.</span>
            </div>
            <p className="text-sm font-medium text-slate-400 leading-relaxed max-w-xs">
              Securely submit, verify and track accident relief claims across India. Designed for speed, transparency, and citizen trust.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#16A34A]">Citizen Services</h4>
            <ul className="space-y-3 text-sm font-bold text-slate-400">
              <li><Link to="/submit-claim" className="hover:text-white transition-colors">Submit a Claim</Link></li>
              <li><Link to="/track-claim" className="hover:text-white transition-colors">Track Claim Status</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Eligibility Criteria</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Support Hub</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#16A34A]">Contact Information</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-400">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <Phone size={14} className="text-[#16A34A]" />
                </div>
                <span>1800-PORTAL-IN (Toll Free)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <Mail size={14} className="text-[#16A34A]" />
                </div>
                <span>relief-support@gov.in</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin size={14} className="text-[#16A34A]" />
                </div>
                <span className="leading-tight">Central Secretariat, New Delhi, India</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#16A34A]">Powered By</h4>
            <div className="flex flex-col gap-6">
               <div className="flex items-center gap-6 opacity-40 hover:opacity-100 transition-all duration-300"> 
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/National_Informatics_Centre_Logo.png" alt="NIC" className="h-6 object-contain" />
                  <img src="https://www.digitalindia.gov.in/writereaddata/files/di-header-logo_0.png" alt="Digital India" className="h-6 object-contain" />
               </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between text-[11px] font-bold text-slate-500 tracking-[0.1em] gap-8">
          <p uppercase>© 2026 GOVERNMENT ACCIDENT COMPENSATION PORTAL • ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-8 uppercase">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
