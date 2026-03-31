import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', state: '', district: '' });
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
    <div className="flex-1 flex items-center justify-center p-4 py-10">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">Register for Claims</h2>
        {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm break-words">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input name="name" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
              <input name="phone" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" name="email" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input type="password" name="password" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
              <input name="state" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">District</label>
              <input name="district" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
            </div>
          </div>
          <button disabled={loading} type="submit" className="w-full bg-blue-600 text-white font-bold py-2 mt-4 px-4 rounded-lg hover:bg-blue-700 transition">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600">
          Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
