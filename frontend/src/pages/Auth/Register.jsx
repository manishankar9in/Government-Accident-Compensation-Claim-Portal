import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

import { ShieldCheck } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', aadhaar: '', state: '', district: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      const userCredential = await signUp(formData.email, formData.password);
      
      try {
        await axios.post('http://localhost:5000/api/auth/sync', {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          aadhaar: formData.aadhaar,
          state: formData.state,
          district: formData.district,
          firebaseUid: userCredential.user.uid
        });
      } catch (syncErr) {
         console.error("Initial MongoDB sync failed locally:", syncErr);
      }
      
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to create an account: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="flex-1 flex items-center justify-center p-4 py-10 bg-[#F8FAFC]">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-[#16A34A]"></div>
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 bg-[#0B3D91]/10 rounded-full flex items-center justify-center mb-3">
            <ShieldCheck className="w-6 h-6 text-[#0B3D91]" />
          </div>
          <h2 className="text-2xl font-bold text-center text-[#0F172A]">Citizen Registration</h2>
          <p className="text-sm text-slate-500 font-medium">Create your secure Government portal account</p>
        </div>
        {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm break-words">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
              <input name="name" required className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91]" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Mobile Number</label>
              <input name="phone" required className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91]" onChange={handleChange} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Email <span className="text-red-500">*</span></label>
              <input type="email" name="email" required className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91]" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Password <span className="text-red-500">*</span></label>
              <input type="password" name="password" required className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91]" onChange={handleChange} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Aadhaar Number (12 Digits) <span className="text-red-500">*</span></label>
            <input name="aadhaar" required maxLength="12" pattern="\d{12}" className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91]" onChange={handleChange} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">State</label>
              <input name="state" required className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91]" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">District</label>
              <input name="district" required className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#0B3D91]" onChange={handleChange} />
            </div>
          </div>
          <button disabled={loading} type="submit" className="w-full bg-[#0B3D91] text-white font-bold py-3 mt-4 px-4 rounded-lg hover:bg-[#0F172A] transition-colors shadow-md disabled:bg-slate-400">
            {loading ? 'Processing Registry...' : 'Register Securely'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm font-bold text-slate-600 border-t border-slate-100 pt-4">
          Already have an account? <Link to="/login" className="text-[#0B3D91] hover:text-[#16A34A] transition-colors">Log in to Portal</Link>
        </p>
      </div>
    </div>
  );
}
