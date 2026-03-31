import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Check, X, CreditCard, Eye, FileText } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [claims, setClaims] = useState([]);
  const [stats, setStats] = useState({ totalClaims: 0, pendingClaims: 0, approvedClaims: 0, paymentSent: 0 });
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('claims');

  // UI Filters
  const [stateFilter, setStateFilter] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');

  // Scheme form
  const [schemeForm, setSchemeForm] = useState({
    schemeName: '', state: '', district: '', accidentType: 'Road', amount: '', eligibility: '', posterUrl: ''
  });

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    
    const fetchAdminData = async () => {
      try {
        const [claimsRes, statsRes, schemesRes] = await Promise.all([
          axios.get('http://localhost:5000/api/admin/claims'),
          axios.get('http://localhost:5000/api/admin/dashboard-stats'),
          axios.get('http://localhost:5000/api/schemes/all')
        ]);
        setClaims(claimsRes.data.claims);
        setStats(statsRes.data.stats);
        if (schemesRes.data.schemes) setSchemes(schemesRes.data.schemes);
      } catch (err) {
        console.error('Error fetching admin data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, [user, navigate]);

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/claims/approve/${id}`, { status: newStatus });
      setClaims(claims.map(c => c._id === id ? { ...c, status: newStatus } : c));
      
      const statsRes = await axios.get('http://localhost:5000/api/admin/dashboard-stats');
      setStats(statsRes.data.stats);
    } catch(err) {
      alert('Failed to update status');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Under Review': return 'bg-orange-100 text-orange-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      case 'Payment Sent': return 'bg-blue-100 text-blue-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const handleSchemeSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: schemeForm.schemeName,
        description: schemeForm.schemeName,
        state: schemeForm.state,
        district: schemeForm.district,
        accidentType: schemeForm.accidentType,
        amount: Number(schemeForm.amount),
        eligibilityDescription: schemeForm.eligibility,
        posterUrl: schemeForm.posterUrl
      };
      const res = await axios.post('http://localhost:5000/api/admin/schemes', payload);
      setSchemes([res.data.scheme, ...schemes]);
      alert('Scheme Created Successfully!');
      setSchemeForm({ schemeName: '', state: '', district: '', accidentType: 'Road', amount: '', eligibility: '', posterUrl: '' });
    } catch (err) {
      alert('Failed to create scheme');
    }
  };

  const handleSchemeChange = (e) => setSchemeForm({ ...schemeForm, [e.target.name]: e.target.value });

  if (loading) return <div className="p-8 text-center text-slate-500">Loading admin panel...</div>;

  const filteredClaims = claims.filter((claim) => {
    return (
      (!stateFilter || claim.state?.toLowerCase().includes(stateFilter.toLowerCase())) &&
      (!districtFilter || claim.district?.toLowerCase().includes(districtFilter.toLowerCase()))
    );
  });

  return (
    <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Admin Control Panel</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 mb-1">Total Claims</p>
          <p className="text-3xl font-bold text-slate-800">{stats.totalClaims}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 mb-1">Pending Verification</p>
          <p className="text-3xl font-bold text-yellow-600">{stats.pendingClaims}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 mb-1">Approved Claims</p>
          <p className="text-3xl font-bold text-green-600">{stats.approvedClaims}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 mb-1">Payment Sent</p>
          <p className="text-3xl font-bold text-blue-600">{stats.paymentSent}</p>
        </div>
      </div>

      <div className="flex gap-4 mb-6 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('claims')} 
          className={`px-4 py-2 font-bold ${activeTab === 'claims' ? 'text-blue-700 border-b-2 border-blue-700' : 'text-slate-500'}`}
        >
          Manage Claims
        </button>
        <button 
          onClick={() => setActiveTab('schemes')} 
          className={`px-4 py-2 font-bold ${activeTab === 'schemes' ? 'text-blue-700 border-b-2 border-blue-700' : 'text-slate-500'}`}
        >
          Manage Schemes
        </button>
      </div>

      {activeTab === 'claims' ? (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-center border-b pb-4 gap-4">
            <h2 className="text-xl font-bold text-slate-800">Claims Needing Attention</h2>
            <div className="flex gap-2">
              <input
                className="px-4 py-2 border rounded-lg bg-slate-50 shadow-sm"
                placeholder="Filter by State"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
              />
              <input
                className="px-4 py-2 border rounded-lg bg-slate-50 shadow-sm"
                placeholder="Filter by District"
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
              />
            </div>
          </div>
          
          {filteredClaims.length === 0 ? (
          <p className="text-slate-500">No claims match your filters or exist yet.</p>
        ) : (
          filteredClaims.map(claim => (
            <div key={claim._id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
                <div className="font-bold text-slate-700">
                  Claim ID: <span className="font-mono text-blue-600">{claim._id}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(claim.status)}`}>
                  {claim.status}
                </span>
              </div>
              
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* User Info Column */}
                <div className="space-y-3">
                  <h3 className="font-bold border-b pb-1 text-slate-800">👤 Claimant Details</h3>
                  <p className="text-sm"><span className="font-semibold">Name:</span> {claim.claimantName}</p>
                  <p className="text-sm"><span className="font-semibold">Phone:</span> {claim.phone}</p>
                  <p className="text-sm"><span className="font-semibold">Address:</span> {claim.address}, {claim.district}, {claim.state}</p>
                  <p className="text-sm"><span className="font-semibold">Relation:</span> {claim.relation}</p>
                  
                  <h3 className="font-bold border-b pb-1 text-slate-800 mt-4">🕊️ Deceased Details</h3>
                  <p className="text-sm"><span className="font-semibold">Name:</span> {claim.deceasedName}</p>
                  <p className="text-sm"><span className="font-semibold">Date of Death:</span> {claim.dateOfDeath}</p>
                  <p className="text-sm"><span className="font-semibold">Death Cert #:</span> {claim.deathCertificateNumber}</p>
                </div>

                {/* Accident & Payment Column */}
                <div className="space-y-3">
                  <h3 className="font-bold border-b pb-1 text-slate-800">🚍 Accident Info</h3>
                  <p className="text-sm"><span className="font-semibold">Type:</span> {claim.accidentType}</p>
                  <p className="text-sm"><span className="font-semibold">Vehicle #:</span> {claim.vehicleNumber || 'N/A'}</p>
                  <p className="text-sm"><span className="font-semibold">Location:</span> {claim.accidentLocation}</p>
                  <p className="text-sm"><span className="font-semibold">Date/Time:</span> {new Date(claim.accidentDateTime).toLocaleString()}</p>
                  <p className="text-sm"><span className="font-semibold">FIR Number:</span> {claim.policeFirNumber}</p>

                  <h3 className="font-bold border-b pb-1 text-slate-800 mt-4">💳 Payment Routing</h3>
                  <p className="text-sm"><span className="font-semibold">Bank:</span> {claim.bankName}</p>
                  <p className="text-sm"><span className="font-semibold">A/C:</span> {claim.accountNumber}</p>
                  <p className="text-sm"><span className="font-semibold">IFSC:</span> {claim.ifscCode}</p>
                  <p className="text-sm"><span className="font-semibold">Nominee:</span> {claim.nomineeName}</p>
                </div>

                {/* Files & Actions Column */}
                <div className="space-y-4">
                  <h3 className="font-bold border-b pb-1 text-slate-800">📎 Uploaded Proofs</h3>
                  <div className="flex flex-col gap-2">
                    {claim.deathCertificateUrl && (
                      <a href={claim.deathCertificateUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                        <FileText className="w-4 h-4"/> View Death Certificate
                      </a>
                    )}
                    {claim.firCopyUrl && (
                      <a href={claim.firCopyUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                        <FileText className="w-4 h-4"/> View Police FIR Copy
                      </a>
                    )}
                    {claim.aadhaarProofUrl && (
                      <a href={claim.aadhaarProofUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                        <FileText className="w-4 h-4"/> View Aadhaar ID
                      </a>
                    )}
                    {claim.accidentImageUrl && (
                      <a href={claim.accidentImageUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                        <Eye className="w-4 h-4"/> View Accident Image
                      </a>
                    )}
                  </div>
                  
                  <h3 className="font-bold border-b pb-1 text-slate-800 pt-2">⚡ Actions</h3>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <button 
                      onClick={() => updateStatus(claim._id, 'Approved')}
                      className="flex items-center justify-center gap-1 bg-green-50 text-green-700 border border-green-200 py-2 px-2 rounded hover:bg-green-100 text-xs font-bold transition">
                      <Check className="w-4 h-4"/> Approve
                    </button>
                    <button 
                      onClick={() => updateStatus(claim._id, 'Rejected')}
                      className="flex items-center justify-center gap-1 bg-red-50 text-red-700 border border-red-200 py-2 px-2 rounded hover:bg-red-100 text-xs font-bold transition">
                      <X className="w-4 h-4"/> Reject
                    </button>
                    <button 
                      onClick={() => updateStatus(claim._id, 'Payment Sent')}
                      className="col-span-2 flex items-center justify-center gap-1 bg-blue-600 text-white py-2 px-2 rounded hover:bg-blue-700 text-xs font-bold shadow-sm transition mt-1">
                      <CreditCard className="w-4 h-4"/> Complete & Send Payment
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Create New Scheme</h2>
            <form onSubmit={handleSchemeSubmit} className="space-y-4">
              <input name="schemeName" required placeholder="Scheme Name (e.g., Tamil Nadu RTC Bus Relief)" value={schemeForm.schemeName} onChange={handleSchemeChange} className="w-full px-4 py-2 border rounded bg-slate-50" />
              <div className="grid grid-cols-2 gap-4">
                <input name="state" required placeholder="State (e.g., Tamil Nadu)" value={schemeForm.state} onChange={handleSchemeChange} className="w-full px-4 py-2 border rounded bg-slate-50" />
                <input name="district" placeholder="District (Optional)" value={schemeForm.district} onChange={handleSchemeChange} className="w-full px-4 py-2 border rounded bg-slate-50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select name="accidentType" value={schemeForm.accidentType} onChange={handleSchemeChange} className="w-full px-4 py-2 border rounded bg-slate-50">
                  <option value="Road">Road</option>
                  <option value="Train">Train</option>
                  <option value="Workplace">Workplace</option>
                </select>
                <input type="number" name="amount" required placeholder="Compensation Amount (₹)" value={schemeForm.amount} onChange={handleSchemeChange} className="w-full px-4 py-2 border rounded bg-slate-50" />
              </div>
              <textarea name="eligibility" required placeholder="Eligibility Criteria" value={schemeForm.eligibility} onChange={handleSchemeChange} className="w-full px-4 py-2 border rounded bg-slate-50" rows="2"></textarea>
              <input name="posterUrl" placeholder="Scheme Poster Image URL (Optional)" value={schemeForm.posterUrl} onChange={handleSchemeChange} className="w-full px-4 py-2 border rounded bg-slate-50" />
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 rounded shadow hover:bg-blue-700">Add Government Scheme</button>
            </form>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Active Schemes</h2>
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {schemes.map((s, idx) => (
                <div key={idx} className="border border-slate-200 p-4 rounded bg-slate-50">
                  <h3 className="font-bold text-blue-700">{s.title || s.schemeName}</h3>
                  <div className="flex gap-2 text-sm text-slate-600 mt-1">
                    <span className="bg-white px-2 py-1 rounded border border-slate-200">{s.state} {s.district ? `(${s.district})` : ''}</span>
                    <span className="bg-white px-2 py-1 rounded border border-slate-200">{s.accidentType}</span>
                    <span className="bg-green-50 text-green-700 px-2 py-1 rounded border border-green-200 font-bold">₹{s.amount.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
