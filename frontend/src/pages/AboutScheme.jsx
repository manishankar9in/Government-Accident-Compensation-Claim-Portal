import React from 'react';
import { ScrollText, FileCheck2, Clock, Users, Shield, ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutScheme() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* HEADER SECTION */}
      <div className="bg-[#0B3D91] py-16 px-6 text-white text-center">
        <h1 className="text-4xl font-bold mb-4">About the Scheme</h1>
        <p className="text-blue-200 font-medium max-w-2xl mx-auto">
          Understand the government's comprehensive initiative for providing immediate and transparent financial relief to victims of fatal and grievous accidents.
        </p>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 py-12 space-y-12">
        {/* OBJECTIVES */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-6">
            <Shield className="w-8 h-8 text-[#16A34A]" />
            <h2 className="text-2xl font-bold text-[#0F172A]">Scheme Objectives</h2>
          </div>
          <p className="text-slate-600 font-medium leading-relaxed mb-6">
            The National Accident Relief Scheme was launched to provide a unified, digital, and corruption-free platform to distribute ex-gratia compensation. The goal is to ensure prompt financial assistance reaches the genuine victims or their assigned heirs without getting lost in bureaucratic red tape.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <span className="font-bold text-[#0B3D91] block mb-2">Direct Benefit</span>
              <span className="text-sm text-slate-600">Fund transfers occur transparently straight into the Aadhaar-linked bank accounts.</span>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
              <span className="font-bold text-[#16A34A] block mb-2">Swift Resolution</span>
              <span className="text-sm text-slate-600">Strict multi-tier verification ensuring an SLA of 30 days for disbursement.</span>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
              <span className="font-bold text-[#EA580C] block mb-2">Universal Scope</span>
              <span className="text-sm text-slate-600">Covers Hit & Run, industrial disasters, and natural calamities under a single portal.</span>
            </div>
          </div>
        </section>

        {/* ELIGIBILITY & WHO CAN APPLY */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-6">
            <Users className="w-8 h-8 text-[#0B3D91]" />
            <h2 className="text-2xl font-bold text-[#0F172A]">Eligibility Rules & Applicants</h2>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#0F172A]">Victims of Grevious Injury</h4>
                <p className="text-sm text-slate-600 font-medium mt-1">Victims suffering from severe trauma or permanent disability due to registered public accidents.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#0F172A]">Legal Heirs / Next of Kin</h4>
                <p className="text-sm text-slate-600 font-medium mt-1">In the event of a fatality, the immediate legal heir (spouse, children, or parents) is eligible to apply.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#0F172A]">Valid FIR requirement</h4>
                <p className="text-sm text-slate-600 font-medium mt-1">Accident must be formally registered with Local Police Jurisdiction (FIR) under relevant sections.</p>
              </div>
            </div>
          </div>
        </section>

        {/* REQUIRED DOCUMENTS */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-6">
            <FileCheck2 className="w-8 h-8 text-[#EA580C]" />
            <h2 className="text-2xl font-bold text-[#0F172A]">Required Documents</h2>
          </div>
          <p className="text-slate-600 text-sm mb-6 font-medium">To ensure a smooth verification flow by the respective departments, please upload clear scanned copies of:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 list-disc pl-6 text-sm font-bold text-[#0B3D91]">
            <li>Aadhaar Card (Victim & Applicant)</li>
            <li>First Information Report (FIR)</li>
            <li>Medical / Post-Mortem Report</li>
            <li>Disability Certificate (If applicable)</li>
            <li>Active Bank Passbook (Front Page)</li>
            <li>Proof of Relationship (Ration Card etc.)</li>
          </ul>
        </section>

        {/* TIMELINE */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-6">
            <Clock className="w-8 h-8 text-[#0F172A]" />
            <h2 className="text-2xl font-bold text-[#0F172A]">Processing Timeline</h2>
          </div>
          <div className="relative border-l-2 border-[#16A34A] pl-8 space-y-8 py-2 ml-4">
            <div className="relative">
              <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-[#16A34A] border-4 border-white"></div>
              <h4 className="font-bold text-[#0F172A]">Day 1-3: Application Review</h4>
              <p className="text-sm text-slate-500 font-medium">Initial screening of documents by the Portal Nodal Officer.</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-slate-300 border-4 border-white"></div>
              <h4 className="font-bold text-[#0F172A]">Day 4-15: Departmental Verification</h4>
              <p className="text-sm text-slate-500 font-medium">Clearance checks by respective Police authorities and Medical Board.</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-slate-300 border-4 border-white"></div>
              <h4 className="font-bold text-[#0F172A]">Day 16-30: Treasury Approval & Disbursement</h4>
              <p className="text-sm text-slate-500 font-medium">District Collector signs off and funds are directly routed via Treasury to the applicant via PFMS.</p>
            </div>
          </div>
        </section>

        {/* DEPARTMENTS */}
        <section className="bg-[#0B3D91] p-8 rounded-2xl shadow-md text-white text-center">
            <Building2 className="w-12 h-12 text-blue-200 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Government Departments Involved</h2>
            <p className="text-blue-100 font-medium text-sm mb-8">
              Multiple tiers of the Government work cohesively to cross-verify claims to eliminate fraud and provide genuine relief.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-bold uppercase tracking-wider">
               <span className="bg-white/10 px-4 py-2 border border-white/20 rounded-md">Ministry of Transport</span>
               <span className="bg-white/10 px-4 py-2 border border-white/20 rounded-md">State Police</span>
               <span className="bg-white/10 px-4 py-2 border border-white/20 rounded-md">Govt Hospitals</span>
               <span className="bg-white/10 px-4 py-2 border border-white/20 rounded-md">District Treasury</span>
               <span className="bg-white/10 px-4 py-2 border border-white/20 rounded-md">Revenue Department</span>
            </div>
        </section>

        <div className="text-center pt-8">
           <Link to="/claim/new" className="inline-flex items-center gap-3 px-8 py-4 bg-[#16A34A] text-white font-bold rounded-lg hover:bg-[#15803d] transition-colors shadow-lg">
              Start Your Claim Application <ArrowRight className="w-5 h-5" />
           </Link>
        </div>

      </div>
    </div>
  );
}
