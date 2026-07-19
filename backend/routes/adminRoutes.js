const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { adminCheck } = require('../middleware/authMiddleware');

router.get('/claims', adminCheck, adminController.getClaims);
router.put('/claims/:id/status', adminCheck, adminController.updateClaimStatus);

router.post('/schemes', adminCheck, adminController.createScheme);
router.put('/schemes/:id', adminCheck, adminController.updateScheme);
router.delete('/schemes/:id', adminCheck, adminController.deleteScheme);

router.get('/dashboard-stats', adminCheck, adminController.getDashboardStats);
router.get('/audit-logs', adminCheck, adminController.getAuditLogs);
router.get('/users', adminCheck, adminController.getAllUsers);

module.exports = router;
