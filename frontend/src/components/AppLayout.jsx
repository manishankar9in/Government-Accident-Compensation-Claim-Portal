import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert } from 'lucide-react';

export default function AppLayout() {
  const { user, logOut } = useAuth() || { user: null, logOut: () => {} };
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const handleLogOut = async () => {
    try {
      await logOut();
      localStorage.removeItem("isAdmin");
      navigate('/login');
    } catch(err) {
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <ShieldAlert className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-slate-800">GovRelief Portal</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  {isAdmin ? (
                    <>
                      <Link to="/admin-dashboard" className="text-slate-600 hover:text-slate-900 font-medium">Admin Dashboard</Link>
                      <Link to="/admin-dashboard" className="text-slate-600 hover:text-slate-900 font-medium whitespace-nowrap hidden sm:block">All Claims</Link>
                      <Link to="/admin-dashboard" className="text-slate-600 hover:text-slate-900 font-medium whitespace-nowrap hidden sm:block">Verify & Settings</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/" className="text-slate-600 hover:text-slate-900 font-medium hidden sm:block">Home</Link>
                      <Link to="/dashboard" className="text-slate-600 hover:text-slate-900 font-medium">Dashboard</Link>
                      <Link to="/claim/new" className="text-slate-600 hover:text-slate-900 font-medium whitespace-nowrap hidden sm:block">My Claims</Link>
                    </>
                  )}
                  <button onClick={handleLogOut} className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 font-medium hover:bg-slate-50 ml-2">Log Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-slate-600 hover:text-slate-900 font-medium">Login</Link>
                  <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1 w-full flex flex-col">
        <Outlet />
      </main>
      <footer className="bg-slate-900 text-slate-400 py-8 text-center">
        <p>&copy; 2026 Government Relief Claims Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
