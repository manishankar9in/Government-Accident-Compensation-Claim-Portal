import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  signInWithPopup,
  getIdToken
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isFirebaseConfigured, setIsFirebaseConfigured] = useState(true);

  useEffect(() => {
    // Detect if Firebase keys are placeholders
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
    if (!apiKey || apiKey.includes("your_api_key") || apiKey.includes("AIzaSyC_fHAiozdybvDcw9C_sWyOcPoXNu3lOT8_placeholder")) {
      console.warn("Firebase config keys are placeholder values. Falling back to mockup citizen access mode.");
      setIsFirebaseConfigured(false);
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            setUser(firebaseUser);
            const idToken = await firebaseUser.getIdToken();
            localStorage.setItem('token', idToken);
            setToken(idToken);
            
            // Sync profile with backend using firebaseUid
            const profileData = await authService.syncProfile({
              firebaseUid: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName || "Citizen User",
              photo: firebaseUser.photoURL || "",
              loginType: firebaseUser.providerData[0]?.providerId || "email"
            });

            const dbUser = profileData.user;
            const userRole = dbUser?.role || 'user';

            // Discriminate based on the active route portal
            const isOfficerOrAdmin = userRole === 'admin' || userRole === 'officer';
            const currentlyLoggingIn = sessionStorage.getItem('isLoggingInAsAdmin') !== null;
            const loggingInAsAdmin = currentlyLoggingIn 
              ? sessionStorage.getItem('isLoggingInAsAdmin') === 'true'
              : (isOfficerOrAdmin && !!localStorage.getItem('adminToken'));

            if (isOfficerOrAdmin) {
              if (!loggingInAsAdmin) {
                // Officer/Admin trying to log in via CitizenLogin -> reject!
                await signOut(auth);
                setUser(null);
                setProfile(null);
                setToken(null);
                localStorage.removeItem('token');
                alert("Access denied: Officers/Admins must use the official Officer Login console.");
                setLoading(false);
                return;
              }
            } else {
              if (loggingInAsAdmin) {
                // Regular user trying to log in via AdminLogin -> reject!
                await signOut(auth);
                setUser(null);
                setProfile(null);
                setToken(null);
                localStorage.removeItem('token');
                alert("Access denied: Citizens must use the Citizen Login page.");
                setLoading(false);
                return;
              }
            }
            
            localStorage.setItem('token', idToken);
            setToken(idToken);
            setProfile(dbUser);
          } catch (err) {
            console.error("Auth profile sync failure:", err);
            setUser(firebaseUser);
          }
        } else {
          setUser(null);
          setProfile(null);
          setToken(null);
          localStorage.removeItem('token');
        }
        setLoading(false);
      });

      return unsubscribe;
    } catch (e) {
      console.error("Firebase Auth initialization error. Running in mockup mode.", e);
      setIsFirebaseConfigured(false);
      setLoading(false);
    }
  }, []);

  const loginCitizen = async (email, password) => {
    setLoading(true);
    sessionStorage.setItem('isLoggingInAsAdmin', 'false');
    localStorage.removeItem('adminToken');

    if (!isFirebaseConfigured) {
      // Dev mock login bypass
      console.warn("Executing dev mock login bypass.");
      const mockUid = "mock-uid-" + email.replace(/[^a-zA-Z0-9]/g, "");
      const mockToken = `mock-token-${email}-${mockUid}`;
      localStorage.setItem('token', mockToken);
      setToken(mockToken);
      setUser({ uid: mockUid, email });

      try {
        const profileData = await authService.syncProfile({
          firebaseUid: mockUid,
          email,
          name: email === "admin@gmail.com" ? "Government Admin" : "Dev Mock Citizen",
          loginType: "email"
        });
        
        const dbUser = profileData.user;
        if (dbUser && (dbUser.role === 'admin' || dbUser.role === 'officer')) {
          setUser(null);
          setProfile(null);
          setToken(null);
          localStorage.removeItem('token');
          setLoading(false);
          return { success: false, message: "Access denied: Officers/Admins must use the official Officer Login console." };
        }

        setProfile(dbUser);
        setLoading(false);
        return { success: true };
      } catch (syncErr) {
        console.error("Sync profile mock failed:", syncErr);
        const mockProfile = {
          firebaseUid: mockUid,
          email,
          name: "Dev Mock Citizen",
          role: "user"
        };
        setProfile(mockProfile);
        setLoading(false);
        return { success: true };
      }
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await userCredential.user.getIdToken();
      localStorage.setItem('token', idToken);
      setToken(idToken);
      
      // Verification before committing user state
      const profileData = await authService.syncProfile({
        firebaseUid: userCredential.user.uid,
        email: userCredential.user.email,
        name: userCredential.user.displayName || "Citizen User",
        loginType: "email"
      });

      const dbUser = profileData.user;
      if (dbUser && (dbUser.role === 'admin' || dbUser.role === 'officer')) {
        await signOut(auth);
        setLoading(false);
        return { success: false, message: "Access denied: Officers/Admins must use the official Officer Login console." };
      }

      return { success: true, user: userCredential.user };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.message };
    }
  };

  const registerCitizen = async (email, password, metadata = {}) => {
    setLoading(true);
    sessionStorage.setItem('isLoggingInAsAdmin', 'false');
    localStorage.removeItem('adminToken');

    if (!isFirebaseConfigured) {
      console.warn("Executing dev mock registration bypass.");
      const mockUid = "mock-uid-" + email.replace(/[^a-zA-Z0-9]/g, "");
      const mockToken = `mock-token-${email}-${mockUid}`;
      localStorage.setItem('token', mockToken);
      setToken(mockToken);
      setUser({ uid: mockUid, email });

      try {
        const profileData = await authService.syncProfile({
          firebaseUid: mockUid,
          email,
          name: metadata.name || "Dev Mock Citizen",
          phone: metadata.phone || "",
          aadhaar: metadata.aadhaar || "",
          state: metadata.state || "",
          district: metadata.district || "",
          loginType: "email"
        });
        setProfile(profileData.user);
        setLoading(false);
        return { success: true };
      } catch (syncErr) {
        console.error("Sync profile mock failed:", syncErr);
        const mockProfile = {
          firebaseUid: mockUid,
          email,
          name: metadata.name || "Dev Mock Citizen",
          role: "user",
          phone: metadata.phone || "",
          aadhaar: metadata.aadhaar || "",
          state: metadata.state || "",
          district: metadata.district || ""
        };
        setProfile(mockProfile);
        setLoading(false);
        return { success: true };
      }
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      const idToken = await firebaseUser.getIdToken();
      localStorage.setItem('token', idToken);
      setToken(idToken);
      
      try {
        await authService.syncProfile({
          firebaseUid: firebaseUser.uid,
          email: firebaseUser.email,
          name: metadata.name || "Citizen User",
          phone: metadata.phone || "",
          aadhaar: metadata.aadhaar || "",
          state: metadata.state || "",
          district: metadata.district || "",
          loginType: "email"
        });
      } catch (syncErr) {
        console.error("MongoDB profile sync failed during signup:", syncErr);
      }
      
      return { success: true, user: firebaseUser };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.message };
    }
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    sessionStorage.setItem('isLoggingInAsAdmin', 'false');
    localStorage.removeItem('adminToken');

    if (!isFirebaseConfigured) {
      const email = "google-citizen@gmail.com";
      const mockUid = "mock-uid-google-citizen";
      const mockToken = `mock-token-${email}-${mockUid}`;
      localStorage.setItem('token', mockToken);
      setToken(mockToken);
      setUser({ uid: mockUid, email });
      setProfile({
        firebaseUid: mockUid,
        email,
        name: "Google Mock Citizen",
        role: "user"
      });
      setLoading(false);
      return { success: true };
    }

    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      const idToken = await userCredential.user.getIdToken();
      localStorage.setItem('token', idToken);
      setToken(idToken);
      
      // Verify user profile
      const profileData = await authService.syncProfile({
        firebaseUid: userCredential.user.uid,
        email: userCredential.user.email,
        name: userCredential.user.displayName || "Citizen User",
        photo: userCredential.user.photoURL || "",
        loginType: "google"
      });

      const dbUser = profileData.user;
      if (dbUser && (dbUser.role === 'admin' || dbUser.role === 'officer')) {
        await signOut(auth);
        setLoading(false);
        return { success: false, message: "Access denied: Officers/Admins must use the official Officer Login console." };
      }

      return { success: true, user: userCredential.user };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.message };
    }
  };

  const loginAdmin = async ({ email, password, state }) => {
    setLoading(true);
    sessionStorage.setItem('isLoggingInAsAdmin', 'true');

    if (!isFirebaseConfigured) {
      console.warn("Executing dev mock admin login bypass.");
      const mockUid = "mock-uid-" + email.replace(/[^a-zA-Z0-9]/g, "");
      const mockToken = `mock-token-${email}-${mockUid}`;
      localStorage.setItem('token', mockToken);
      setToken(mockToken);
      setUser({ uid: mockUid, email });

      try {
        const adminLoginRes = await authService.adminLogin({
          email,
          token: mockToken,
          state: state || "Andhra Pradesh"
        });

        localStorage.setItem('adminToken', adminLoginRes.token || "mock-admin-jwt-token");
        setProfile(adminLoginRes.user);
        setLoading(false);
        return { success: true };
      } catch (syncErr) {
        console.error("Admin login mock failed:", syncErr);
        setLoading(false);
        return {
          success: false,
          message: syncErr.response?.data?.message || syncErr.message || "Officer login failed."
        };
      }
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await userCredential.user.getIdToken();
      
      const adminLoginRes = await authService.adminLogin({ email, token: idToken, state });
      
      const dbUser = adminLoginRes.user;
      if (dbUser && dbUser.role !== 'admin' && dbUser.role !== 'officer') {
        await signOut(auth);
        setLoading(false);
        return { success: false, message: "Access denied: Citizens must use the Citizen Login page." };
      }

      localStorage.setItem('token', idToken);
      setToken(idToken);
      localStorage.setItem('adminToken', adminLoginRes.token);
      setProfile(dbUser);
      setUser(userCredential.user);
      setLoading(false);
      
      return { success: true };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  const logout = async () => {
    if (isFirebaseConfigured) {
      try {
        await signOut(auth);
      } catch (e) {
        console.log("Firebase signOut error", e);
      }
    }
    localStorage.removeItem('token');
    localStorage.removeItem('adminToken');
    sessionStorage.removeItem('isLoggingInAsAdmin');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    try {
      const res = await authService.getProfile();
      if (res.success && res.user) {
        setProfile(res.user);
      }
    } catch (err) {
      console.error("Failed to refresh user profile node:", err);
    }
  };

  const value = {
    user,
    profile,
    loading,
    token,
    loginCitizen,
    registerCitizen,
    loginAdmin,
    loginWithGoogle,
    logout,
    refreshProfile,
    isLoggedIn: !!(token && profile && (user || profile.firebaseUid)),
    role: profile?.role || 'user',
    isAdmin:
      (profile?.role === 'admin' || profile?.role === 'officer') &&
      !!localStorage.getItem('adminToken')
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
