const express = require("express");
const { submitProblem, getPrescriptions } = require("../controllers/patientController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/problems", protect, authorize("patient"), submitProblem);
router.get("/prescriptions", protect, authorize("patient"), getPrescriptions);

module.exports = router;
