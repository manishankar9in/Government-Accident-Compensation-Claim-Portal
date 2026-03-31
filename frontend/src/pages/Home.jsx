import { Link } from 'react-router-dom';
import { ShieldAlert, FileText, CheckCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center">
      <section className="w-full bg-blue-700 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Government Accident Compensation Portal</h1>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">Securely submit and track relief claims for victims of public, road, and workplace accidents.</p>
        <div className="flex justify-center gap-4">
          <Link to="/claim/new" className="px-6 py-3 bg-white text-blue-700 font-bold rounded-lg shadow hover:bg-slate-100 flex items-center gap-2">
            Submit a Claim <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/login" className="px-6 py-3 border border-white text-white font-bold rounded-lg hover:bg-blue-600">
            Track Status
          </Link>
        </div>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Secure & Transparent</h3>
          <p className="text-slate-600">Government level security for document submission and real-time tracking.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Easy Process</h3>
          <p className="text-slate-600">Simple multi-step form to upload FIR, death certificates, and ID proofs without hassle.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Fast Approvals</h3>
          <p className="text-slate-600">Directly sent to the concerned department for swift verification and payment transfer.</p>
        </div>
      </section>
    </div>
  );
}
