const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const claimController = require("../controllers/claimController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post(
  "/create",
  verifyToken,
  upload.fields([
    { name: "deathCertificate" },
    { name: "firCopy" },
    { name: "accidentImage" },
    { name: "vehicleImage" },
    { name: "aadhaarProof" }
  ]),
  claimController.createClaim
);

router.get("/all", claimController.getAllClaims);
router.get("/my-claims", verifyToken, claimController.getMyClaims);
router.get("/user/:userId", verifyToken, claimController.getUserClaims);
router.get("/track/:id", claimController.trackClaim);
router.get("/:id/document/:docType", verifyToken, claimController.getClaimDocument);
router.get("/:id", verifyToken, claimController.getClaimById);

module.exports = router;
