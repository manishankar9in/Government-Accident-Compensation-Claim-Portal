const User = require("../models/User");
const jwt = require("jsonwebtoken");

const detectStateFromEmail = (email) => {
  const lower = (email || '').toLowerCase();
  if (lower.includes("telangana") || lower.includes("tg") || lower.includes("ts") || lower.includes("hyd")) return "Telangana";
  if (lower.includes("andhra") || lower.includes("ap")) return "Andhra Pradesh";
  if (lower.includes("maharashtra") || lower.includes("mh")) return "Maharashtra";
  if (lower.includes("karnataka") || lower.includes("ka")) return "Karnataka";
  if (lower.includes("delhi") || lower.includes("dl")) return "Delhi";
  if (lower.includes("tamil") || lower.includes("tn")) return "Tamil Nadu";
  if (lower.includes("kerala") || lower.includes("kl")) return "Kerala";
  if (lower.includes("gujarat") || lower.includes("gj")) return "Gujarat";
  return null;
};

const resolveRoleAndState = (email, providedState, existingRole) => {
  const normalizedEmail = (email || '').toLowerCase();
  const isGov = normalizedEmail.endsWith(".gov.in") || normalizedEmail.includes("@gov.in") || normalizedEmail.includes("officer");
  const isSuper = normalizedEmail === "government@portalclaim.in" || normalizedEmail === "admin@gmail.com" || normalizedEmail === "admin@accidentportal.com" || normalizedEmail.includes("admin");
  const resolvedRole = existingRole === "admin" || existingRole === "officer"
    ? existingRole
    : (isSuper ? "admin" : isGov ? "officer" : "user");
  const resolvedState = providedState || detectStateFromEmail(email) || "Andhra Pradesh";
  return { role: resolvedRole, state: resolvedState };
};

exports.syncUser = async (req, res) => {
  try {
    const { name, email, phone, aadhaar, state, district, firebaseUid, photo, loginType } = req.body;

    const activeUid = firebaseUid || req.user?.uid;
    const activeEmail = email || req.user?.email;

    if (!activeEmail) {
      return res.status(400).json({ success: false, message: "Email required for profile synchronization" });
    }

    let user = await User.findOne({ email: activeEmail });

    if (!user) {
      user = await User.create({
        firebaseUid: activeUid,
        name: name || "Citizen User",
        email: activeEmail,
        phone: phone || "",
        aadhaar: aadhaar || "",
        state: state || detectStateFromEmail(activeEmail) || "",
        district: district || "",
        photo: photo || "",
        loginType: loginType || "email",
        role: "user"
      });
    } else {
      user.firebaseUid = activeUid;
      if (name) user.name = name;
      if (phone) user.phone = phone;
      if (aadhaar) user.aadhaar = aadhaar;
      if (state) user.state = state;
      if (district) user.district = district;
      if (photo) user.photo = photo;
      if (loginType) user.loginType = loginType;
      await user.save();
    }

    res.json({ success: true, message: "User profile synchronized successfully", user });
  } catch (error) {
    console.error("PROFILE SYNC ERROR:", error);
    res.status(500).json({ success: false, message: "Profile synchronization failed" });
  }
};

exports.getUserByFirebaseUid = async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.params.firebaseUid });
    if (!user) return res.status(404).json({ success: false, message: "User profile node not found" });
    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error retrieving user" });
  }
};

exports.adminLogin = async (req, res) => {
  try {
    const { email, state } = req.body;

    // Strict validation: Reject if officer email's designated state does not match the selected state
    const detected = detectStateFromEmail(email);
    if (detected && state && detected.toLowerCase() !== state.toLowerCase()) {
      return res.status(403).json({ 
        success: false, 
        message: `Forbidden: Email '${email}' is designated for ${detected}, but you selected ${state}.` 
      });
    }

    let user = await User.findOne({ email });
    const { role: resolvedRole, state: resolvedState } = resolveRoleAndState(email, state, user?.role);

    if (!user) {
      user = await User.create({
        email,
        name: email.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
        role: resolvedRole,
        state: resolvedState,
        loginType: 'email'
      });
    } else {
      if (user.role === 'user' && resolvedRole !== 'user') {
        user.role = resolvedRole;
      }
      if (state) {
        user.state = state;
      } else if (user.role === 'admin' || user.role === 'officer') {
        user.state = user.state || resolvedState;
      }
      await user.save();
    }

    if (!user || (user.role !== "admin" && user.role !== "officer")) {
      return res.status(403).json({ success: false, message: "Not authorized as system administrator or state officer" });
    }

    if (user.role === 'officer' && state) {
      if (user.state && user.state.toLowerCase() !== state.toLowerCase()) {
        return res.status(403).json({ success: false, message: `Forbidden: Email is registered for ${user.state}, but you selected ${state}.` });
      }
      user.state = state;
      await user.save();
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '1d' });
    res.json({ success: true, token, user });
  } catch (err) {
    console.error("ADMIN LOGIN ERROR:", err);
    res.status(500).json({ success: false, message: "Server error issuing admin authorization token" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, address, state, district, aadhaar } = req.body;
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "Profile not found" });
    }

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (address !== undefined) user.address = address;
    if (state !== undefined) user.state = state;
    if (district !== undefined) user.district = district;
    if (aadhaar !== undefined) user.aadhaar = aadhaar;

    await user.save();
    res.json({ success: true, message: "Profile updated successfully", user });
  } catch (err) {
    console.error("UPDATE PROFILE ERROR:", err);
    res.status(500).json({ success: false, message: "Server error updating profile details" });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-__v');
    if (!user) {
      return res.status(404).json({ success: false, message: "Profile not found" });
    }
    res.json({ success: true, user });
  } catch (err) {
    console.error("GET PROFILE ERROR:", err);
    res.status(500).json({ success: false, message: "Server error fetching profile" });
  }
};

