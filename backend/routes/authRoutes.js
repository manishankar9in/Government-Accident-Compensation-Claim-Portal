const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { verifyToken } = require("../middleware/authMiddleware");

// POST /api/auth/sync
router.post("/sync", verifyToken, authController.syncUser);
router.put("/profile", verifyToken, authController.updateProfile);
router.get("/profile", verifyToken, authController.getProfile);

// GET /api/auth/:firebaseUid
router.get("/:firebaseUid", authController.getUserByFirebaseUid);

// POST /api/auth/admin-login (Verify role and issue JWT)
router.post("/admin-login", authController.adminLogin);

module.exports = router;
