// const User = require("../models/User");

// const express = require("express");
// const { getAssignedProblems, submitPrescription } = require("../controllers/doctorController");
// const { protect, authorize } = require("../middleware/authMiddleware");

// const router = express.Router();

// router.get("/problems", protect, authorize("doctor"), getAssignedProblems);
// router.post("/prescribe", protect, authorize("doctor"), submitPrescription);

// // Add this code before 'module.exports = router;'

// router.get("/", protect, authorize("doctor", "patient"), async (req, res) => {
//   const specialityFilter = req.query.speciality;
//   const filter = { role: "doctor" };

//   if (specialityFilter) {
//     filter.speciality = specialityFilter;
//   }

//   try {
//     const doctors = await User.find(filter).select("-password");
//     res.json(doctors);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to fetch doctors" });
//   }
// });


// module.exports = router;


const express = require("express");
const User = require("../models/User");
const Appointment = require("../models/Appointment");
const { getAssignedProblems, submitPrescription } = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Get assigned problems for doctor
router.get("/problems", protect, authorize("doctor"), getAssignedProblems);

// Submit a prescription by doctor
router.post("/prescribe", protect, authorize("doctor"), submitPrescription);

// Get the list of doctors (with optional speciality filter)
router.get("/", protect, authorize("doctor", "patient"), async (req, res) => {
  const specialityFilter = req.query.speciality;
  const filter = { role: "doctor" };

  if (specialityFilter) {
    filter.speciality = specialityFilter;
  }

  try {
    const doctors = await User.find(filter).select("-password");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch doctors" });
  }
});

// Get appointments assigned to the logged-in doctor
router.get("/appointments", protect, authorize("doctor"), async (req, res) => {
  try {
    const doctorId = req.user.id;
    const appointments = await Appointment.find({ doctorId })
      .populate("patientId", "name email") // populate patient name and email
      .exec();

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
});

// Update appointment status (approve or others)
router.patch("/appointments/:id/status", protect, authorize("doctor"), async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!["pending", "approved", "cancelled"].includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  try {
    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Verify the logged-in doctor owns this appointment
    if (appointment.doctorId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to update this appointment" });
    }

    appointment.status = status;
    await appointment.save();

    res.json({ message: "Appointment status updated", appointment });
  } catch (err) {
    res.status(500).json({ message: "Failed to update appointment status" });
  }
});

module.exports = router;

