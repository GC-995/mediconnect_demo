
const express = require("express");
const { getAssignedProblems, submitPrescription } = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/problems", protect, authorize("doctor"), getAssignedProblems);
router.post("/prescribe", protect, authorize("doctor"), submitPrescription);

module.exports = router;
