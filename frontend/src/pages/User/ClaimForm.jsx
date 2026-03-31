import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { State, City } from "country-state-city";

export default function ClaimForm() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  const [form, setForm] = useState({
    claimantName: "", phone: "", address: "", stateCode: "", state: "", district: "", relation: "",
    deceasedName: "", dateOfDeath: "", numberOfDeceased: "1", deathCertificateNumber: "",
    accidentType: "Road", vehicleNumber: "", accidentLocation: "", accidentDateTime: "", policeFirNumber: "",
    bankName: "", accountNumber: "", ifscCode: "", nomineeName: ""
  });

  const [files, setFiles] = useState({});
  const [loading, setLoading] = useState(false);
  const [availableSchemes, setAvailableSchemes] = useState([]);
  const [matchedScheme, setMatchedScheme] = useState(null);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    axios.get(`http://localhost:5000/api/auth/${user.uid}`)
      .then(res => setProfile(res.data.user))
      .catch(async (err) => {
        // Auto-heal missing profile in MongoDB (since Register removed it temporarily)
        try {
          const syncRes = await axios.post('http://localhost:5000/api/auth/sync', {
            name: user.displayName || user.email?.split('@')[0] || "User",
            email: user.email,
            firebaseUid: user.uid
          });
          setProfile(syncRes.data.user);
        } catch (syncErr) {
          console.error("Auto-sync failed", syncErr);
        }
      });
    // Fetch active schemes for auto-matching
    axios.get('http://localhost:5000/api/schemes/all').then(res => setAvailableSchemes(res.data.schemes)).catch(console.error);
  }, [user, navigate]);

  useEffect(() => {
    if (form.state && form.accidentType) {
      const match = availableSchemes.find(s => 
        s.state.toLowerCase() === form.state.toLowerCase() && 
        s.accidentType.toLowerCase() === form.accidentType.toLowerCase()
      );
      setMatchedScheme(match || null);
    } else {
      setMatchedScheme(null);
    }
  }, [form.state, form.accidentType, availableSchemes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profile) {
      alert("⚠️ Your profile is still syncing with the database. Please wait a moment or refresh the page before submitting.");
      return;
    }
    try {
      setLoading(true);
      const data = new FormData();
      
      // Append all text fields
      Object.keys(form).forEach((key) => {
        data.append(key, form[key]);
      });
      data.append("userId", profile._id);

      // Append all file fields
      Object.keys(files).forEach((key) => {
        if (files[key]) data.append(key, files[key]);
      });

      await axios.post("http://localhost:5000/api/claims/create", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      
      alert("Claim submitted successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error submitting claim: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const states = State.getStatesOfCountry("IN");
  const districts = form.stateCode ? City.getCitiesOfState("IN", form.stateCode) : [];

  const handleStateChange = (e) => {
    const code = e.target.value;
    const name = states.find(s => s.isoCode === code)?.name || "";
    setForm({ ...form, stateCode: code, state: name, district: "" }); // Reset district
  };

  const handleDistrictChange = (e) => {
    setForm({ ...form, district: e.target.value });
  };

  const handleFileChange = (e) => setFiles({ ...files, [e.target.name]: e.target.files[0] });

  return (
    <div className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full">
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-slate-200">
        <h2 className="text-3xl font-bold mb-6 text-slate-800 border-b pb-4">Government Relief Claim Form</h2>
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Claimant Details */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-blue-700">👤 Claimant Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="claimantName" placeholder="Claimant Name" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              <input name="phone" placeholder="Phone Number" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              
              <select name="stateCode" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleStateChange} value={form.stateCode || ""}>
                <option value="">Select State</option>
                {states.map(s => <option key={s.isoCode} value={s.isoCode}>{s.name}</option>)}
              </select>

              <select name="district" required disabled={!form.stateCode} className="w-full px-4 py-2 border rounded-lg bg-slate-50 disabled:opacity-50" onChange={handleDistrictChange} value={form.district}>
                <option value="">Select District</option>
                {districts.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
              </select>

              <input name="relation" placeholder="Relation to Deceased" required className="w-full px-4 py-2 border rounded-lg bg-slate-50 md:col-span-2" onChange={handleChange} />
            </div>
            <textarea name="address" placeholder="Full Address with Pincode" required rows="2" className="mt-4 w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange}></textarea>
          </section>

          {/* Deceased Details */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-blue-700">🕊️ Deceased Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="deceasedName" placeholder="Deceased Person Name" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Date of Death</label>
                <input type="date" name="dateOfDeath" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              </div>
              <input type="number" name="numberOfDeceased" placeholder="Number of Deceased Persons" min="1" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} value={form.numberOfDeceased} />
              <input name="deathCertificateNumber" placeholder="Death Certificate Number" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
            </div>
          </section>

          {/* Accident Details */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-blue-700">🚍 Accident Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select name="accidentType" className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} value={form.accidentType}>
                <option value="Road">Road (Bus / Bike / Car)</option>
                <option value="Train">Train</option>
                <option value="Workplace">Workplace</option>
              </select>
              <input name="vehicleNumber" placeholder="Vehicle Number (If any)" className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              <input name="accidentLocation" placeholder="Accident Location" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Date & Time of Accident</label>
                <input type="datetime-local" name="accidentDateTime" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              </div>
              <input name="policeFirNumber" placeholder="Police FIR Number" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
            </div>
          </section>

          {/* Payment Details */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-blue-700">💳 Payment Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="bankName" placeholder="Bank Name" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              <input name="accountNumber" placeholder="Account Number" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              <input name="ifscCode" placeholder="IFSC Code" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
              <input name="nomineeName" placeholder="Nominee Name" required className="w-full px-4 py-2 border rounded-lg bg-slate-50" onChange={handleChange} />
            </div>
          </section>

          {/* File Uploads */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-blue-700">📎 File Uploads</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">Death Certificate (PDF/Img) *</label>
                <input type="file" name="deathCertificate" accept=".pdf,.png,.jpg,.jpeg" required className="w-full" onChange={handleFileChange} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">FIR Copy (PDF/Img) *</label>
                <input type="file" name="firCopy" accept=".pdf,.png,.jpg,.jpeg" required className="w-full" onChange={handleFileChange} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Aadhaar Proof (PDF/Img) *</label>
                <input type="file" name="aadhaarProof" accept=".pdf,.png,.jpg,.jpeg" required className="w-full" onChange={handleFileChange} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Accident Image / Proof</label>
                <input type="file" name="accidentImage" accept=".pdf,.png,.jpg,.jpeg" className="w-full" onChange={handleFileChange} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Vehicle Image (Optional)</label>
                <input type="file" name="vehicleImage" accept=".pdf,.png,.jpg,.jpeg" className="w-full" onChange={handleFileChange} />
              </div>
            </div>
          </section>

          {matchedScheme && (
            <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg mb-6 shadow-sm">
              <h4 className="font-bold text-blue-800 text-lg flex items-center gap-2">
                <span>🎉</span> Eligible Scheme Automatically Matched!
              </h4>
              <p className="text-blue-700 font-extrabold text-xl mt-1">{matchedScheme.title || matchedScheme.schemeName}</p>
              <p className="text-sm text-blue-600 font-medium">Potential Compensation Amount: ₹{matchedScheme.amount?.toLocaleString()}</p>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200">
            <button disabled={loading} type="submit" className="w-full bg-blue-600 font-bold text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition">
              {loading ? 'Submitting & Uploading. Please wait...' : 'Submit Final Claim Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
