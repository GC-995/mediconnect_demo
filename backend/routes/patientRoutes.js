const express = require("express");
const { submitProblem, getPrescriptions } = require("../controllers/patientController");
const { protect, authorize } = require("../middleware/authMiddleware");
const Appointment = require("../models/Appointment");

const router = express.Router();
// Get all appointments for the logged-in patient
router.get("/appointments", protect, authorize("patient"), async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .populate("doctorId", "name speciality") // Optional: populate doctor info
      .exec();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
});
router.post("/problems", protect, authorize("patient"), submitProblem);
router.get("/prescriptions", protect, authorize("patient"), getPrescriptions);

module.exports = router;
