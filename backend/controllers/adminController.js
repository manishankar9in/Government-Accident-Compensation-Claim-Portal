const Claim = require('../models/Claim');
const Scheme = require('../models/Scheme');
const AuditLog = require('../models/AuditLog');
const Notification = require('../models/Notification');
const User = require('../models/User');

const UNIVERSAL_SCHEME_STATES = new Set([
  'central',
  'all india',
  'all states',
  'national highways',
  'disaster affected areas'
]);

const isUniversalSchemeState = (state) => UNIVERSAL_SCHEME_STATES.has((state || '').toLowerCase());

exports.getClaims = async (req, res) => {
  try {
    const { state, district } = req.query;
    let query = {};
    
    // Officer constraint: Restrict view to officer's designated state
    if (req.user && req.user.role === 'officer') {
      query.state = req.user.state;
    } else if (state) {
      query.state = state;
    }
    
    if (district) query.district = district;

    const claims = await Claim.find(query)
      .populate({ path: 'userId', select: 'name email', match: { _id: { $exists: true } } })
      .populate({ path: 'schemeId', select: 'title amount schemeName', match: { _id: { $exists: true } } })
      .sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, claims });
  } catch (err) {
    console.error("Claims query failure:", err);
    res.status(500).json({ success: false, message: 'Claims query failure' });
  }
};

exports.updateClaimStatus = async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    
    const currentClaim = await Claim.findById(req.params.id);
    if (!currentClaim) return res.status(404).json({ success: false, message: 'Claim not found' });
    
    // Officer constraint: Prevent status change of claims in other states
    if (req.user && req.user.role === 'officer' && currentClaim.state !== req.user.state) {
      return res.status(403).json({ success: false, message: 'Forbidden: You can only update claims within your designated state.' });
    }

    const isTerminal = (s) => (s?.toLowerCase().includes('approved') || s?.toLowerCase().includes('rejected') || s === 'Closed');
    if (isTerminal(currentClaim.status)) {
      return res.status(403).json({ success: false, message: 'Process Locked: This case is already closed and cannot be modified further.' });
    }

    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status, adminRemarks, updatedAt: Date.now() },
      { new: true }
    );

    await AuditLog.create({
      action: 'STATUS_UPDATE',
      claimId: claim._id,
      details: `Status updated to: ${status}. Remarks: ${adminRemarks || 'None'} (Updated by: ${req.user?.email || 'System'})`
    });

    await Notification.create({
      userId: claim.userId || req.user?._id || '000000000000000000000000',
      claimId: claim._id,
      type: 'STATUS_UPDATE',
      message: `Your claim (${claim._id.toString().slice(-6)}) status has been updated to ${status}. Remarks: ${adminRemarks || 'None'}`
    });

    res.status(200).json({ success: true, claim });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error updating claim status' });
  }
};

exports.createScheme = async (req, res) => {
  try {
    const {
      schemeName, authorizedAmount, eligibility, imageUrl,
      state, description, accidentType
    } = req.body;

    const resolvedTitle = schemeName || req.body.title;
    const resolvedAmount = Number(authorizedAmount || req.body.amount || 0);
    const resolvedEligibility = eligibility || req.body.eligibilityDescription || '';
    const resolvedPosterUrl = imageUrl || req.body.posterUrl || '';
    const resolvedState = state || req.body.state;

    const schemeData = {
      title: resolvedTitle,
      schemeName: resolvedTitle,           // alias kept in sync
      amount: resolvedAmount,
      eligibilityDescription: resolvedEligibility,
      posterUrl: resolvedPosterUrl,
      imageUrl: resolvedPosterUrl,         // alias kept in sync
      state: resolvedState,
      description: description || req.body.description,
      accidentType: accidentType || req.body.accidentType || '',
    };

    // Force officer state if role is officer
    if (req.user && req.user.role === 'officer') {
      schemeData.state = req.user.state;
    }

    if (!schemeData.title) return res.status(400).json({ success: false, message: 'Scheme name is required' });
    if (!schemeData.state) return res.status(400).json({ success: false, message: 'State jurisdiction is required' });

    const scheme = await Scheme.create(schemeData);
    res.status(201).json({ success: true, scheme });
  } catch (err) {
    console.error('CREATE SCHEME ERROR:', err);
    res.status(500).json({ success: false, message: 'Error creating scheme: ' + err.message });
  }
};

exports.updateScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) return res.status(404).json({ success: false, message: 'Scheme not found' });
    
    // Officer constraint: Restrict modification to state schemes (national schemes are read-only)
    if (req.user && req.user.role === 'officer' && !isUniversalSchemeState(scheme.state) && scheme.state !== req.user.state) {
      return res.status(403).json({ success: false, message: 'Forbidden: You can only edit schemes for your own state.' });
    }

    // Map frontend field names to model field names
    const {
      schemeName, authorizedAmount, eligibility, imageUrl,
      state, description, accidentType
    } = req.body;

    if (schemeName !== undefined) {
      scheme.title = schemeName;
      scheme.schemeName = schemeName;
    }
    if (authorizedAmount !== undefined) {
      scheme.amount = Number(authorizedAmount);
    }
    if (eligibility !== undefined) {
      scheme.eligibilityDescription = eligibility;
    }
    if (imageUrl !== undefined) {
      scheme.posterUrl = imageUrl;
      scheme.imageUrl = imageUrl;
    }
    if (state !== undefined) {
      scheme.state = state;
    }
    if (description !== undefined) {
      scheme.description = description;
    }
    if (accidentType !== undefined) {
      scheme.accidentType = accidentType;
    }

    // Also handle direct model field names if passed
    if (req.body.title && !schemeName) {
      scheme.title = req.body.title;
      scheme.schemeName = req.body.title;
    }
    if (req.body.amount && !authorizedAmount) {
      scheme.amount = Number(req.body.amount);
    }
    if (req.body.posterUrl && !imageUrl) {
      scheme.posterUrl = req.body.posterUrl;
      scheme.imageUrl = req.body.posterUrl;
    }

    const updated = await scheme.save();
    res.status(200).json({ success: true, scheme: updated });
  } catch (err) {
    console.error('UPDATE SCHEME ERROR:', err);
    res.status(500).json({ success: false, message: 'Error updating scheme' });
  }
};

exports.deleteScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) return res.status(404).json({ success: false, message: 'Scheme not found' });

    // Officer constraint: Restrict deletion to state schemes (national schemes are read-only)
    if (req.user && req.user.role === 'officer' && !isUniversalSchemeState(scheme.state) && scheme.state !== req.user.state) {
      return res.status(403).json({ success: false, message: 'Forbidden: You can only delete schemes for your own state.' });
    }

    await Scheme.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Scheme deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error deleting scheme' });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const { state, district } = req.query;
    let query = {};
    
    if (req.user && req.user.role === 'officer') {
      query.state = req.user.state;
    } else if (state) {
      query.state = state;
    }
    
    if (district) query.district = district;

    const totalClaims = await Claim.countDocuments(query);
    const pendingClaims = await Claim.countDocuments({ ...query, status: 'Pending' });
    const approvedClaims = await Claim.countDocuments({ ...query, status: /Approved/ });
    const paymentSent = await Claim.countDocuments({ ...query, status: /Payment Sent/ });

    let totalReliefVal = 0;
    try {
      const financialStats = await Claim.aggregate([
        { $match: { ...query, status: /Approved|Payment Sent/, authorizedAmount: { $exists: true, $ne: null } } },
        { $group: { _id: null, totalValue: { $sum: "$authorizedAmount" } } }
      ]);
      totalReliefVal = financialStats[0]?.totalValue || 0;
    } catch (aggErr) {
      console.error("Aggregation Failure:", aggErr);
    }

    res.status(200).json({
      success: true,
      stats: { totalClaims, pendingClaims, approvedClaims, paymentSent, totalReliefVal }
    });
  } catch (err) {
    console.error("Dashboard Stats Error:", err);
    res.status(500).json({ success: false, message: 'Dashboard stats load error' });
  }
};

exports.getAuditLogs = async (req, res) => {
  try {
    let query = {};
    if (req.user && req.user.role === 'officer') {
      const claimIds = await Claim.find({ state: req.user.state }).select('_id');
      query.claimId = { $in: claimIds.map(c => c._id) };
    }

    const logs = await AuditLog.find(query)
      .populate({ path: 'claimId', select: 'claimantName _id' })
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, logs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching audit logs' });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    let query = { role: 'user' }; // Fetch regular users/citizens
    if (req.user && req.user.role === 'officer') {
      query.state = req.user.state;
    }
    const users = await User.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  } catch (err) {
    console.error("GET ALL USERS ERROR:", err);
    res.status(500).json({ success: false, message: 'Error fetching users list' });
  }
};
