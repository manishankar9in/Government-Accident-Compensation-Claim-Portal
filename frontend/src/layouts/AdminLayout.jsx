import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert } from 'lucide-react';

export default function AdminLayout() {
  const { logOut } = useAuth() || { logOut: () => {} };
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      await logOut();
      localStorage.removeItem("isAdmin");
      navigate('/admin-login');
    } catch(err) {
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <nav className="bg-slate-900 border-b border-indigo-900 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/admin-dashboard" className="flex items-center gap-2">
                <ShieldAlert className="h-8 w-8 text-indigo-400" />
                <span className="text-xl font-bold text-white tracking-wide">GovAdmin <span className="text-slate-400 font-normal">Terminal</span></span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/admin-dashboard" className="text-slate-300 hover:text-white font-medium transition">Admin Dashboard</Link>
              <Link to="/admin-dashboard" className="text-slate-300 hover:text-white font-medium whitespace-nowrap hidden md:block transition">All Claims</Link>
              <Link to="/admin-dashboard" className="text-slate-300 hover:text-white font-medium whitespace-nowrap hidden lg:block transition">Verify & Settings</Link>
              <button 
                onClick={handleLogOut} 
                className="px-4 py-2 border border-slate-700 bg-slate-800 rounded-md text-white font-bold hover:bg-slate-700 ml-2 transition shadow-lg">
                Secure Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1 w-full flex flex-col p-4">
        <Outlet />
      </main>
    </div>
  );
}
