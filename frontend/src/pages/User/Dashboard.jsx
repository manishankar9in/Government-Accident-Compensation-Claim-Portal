import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FileText, PlusCircle, CheckCircle, Clock } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const userRes = await axios.get(`http://localhost:5000/api/auth/${user.uid}`);
        const mongoUser = userRes.data.user;
        setProfile(mongoUser);
        
        if (mongoUser) {
          if (mongoUser.role === 'admin') {
            navigate('/admin');
            return;
          }
          const claimsRes = await axios.get(`http://localhost:5000/api/claims/user/${mongoUser._id}`);
          setClaims(claimsRes.data.claims);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user, navigate]);

  if (loading) return <div className="p-8 text-center text-slate-500">Loading your profile...</div>;

  return (
    <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Dashboard</h1>
          <p className="text-slate-600">Welcome back, {profile?.name || user?.email}</p>
        </div>
        <Link to="/claim/new" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2">
          <PlusCircle className="w-5 h-5"/> New Claim
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-8">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-2 font-bold text-slate-700">
          <FileText className="w-5 h-5"/> My Claims Status
        </div>
        
        {claims.length === 0 ? (
          <div className="p-10 text-center text-slate-500 flex flex-col items-center bg-slate-50/50">
            <FileText className="w-16 h-16 text-slate-300 mb-4" />
            <p className="text-lg">You haven't submitted any accident compensation claims yet.</p>
          </div>
        ) : (
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {claims.map((claim) => (
              <div key={claim._id} className="border border-slate-200 rounded-lg p-5 shadow-sm bg-white relative">
                
                <h3 className="font-bold text-lg text-slate-800 mb-1 border-b pb-2">Claim #{claim._id.substring(18)}</h3>
                <p className="text-sm mt-3 text-slate-600"><span className="font-semibold">Deceased:</span> {claim.deceasedName}</p>
                <p className="text-sm text-slate-600"><span className="font-semibold">Submitted:</span> {new Date(claim.createdAt).toLocaleDateString()}</p>
                
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-slate-700">Claim Status:</span>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full font-bold ${
                      claim.status === 'Pending' || claim.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                      claim.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      claim.status === 'Payment Sent' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                    }`}>
                       {claim.status === 'Approved' ? <CheckCircle className="w-3 h-3"/> : <Clock className="w-3 h-3"/>} {claim.status}
                    </span>
                  </div>
                  
                  {claim.status === 'Payment Sent' && (
                    <div className="flex items-center gap-2 text-sm mt-2">
                      <span className="font-semibold text-slate-700">Payment Status 💸:</span>
                      <span className="text-green-600 font-bold">Sent to Bank</span>
                    </div>
                  )}

                  {claim.adminRemarks && (
                    <div className="mt-3 p-3 bg-red-50 text-red-800 text-sm rounded border border-red-100">
                      <strong>Admin Message:</strong> {claim.adminRemarks}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
