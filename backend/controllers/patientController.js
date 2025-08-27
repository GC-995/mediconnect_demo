const Problem = require("../models/Problem");
const Prescription = require("../models/Prescription");
const User = require("../models/User");

// Submit problem
exports.submitProblem = async (req, res) => {
    const { problemType, description, duration, notes } = req.body;
    try {
        const doctor = await User.findOne({ role: "doctor",speciality: problemType }); // Simple doctor assignment logic
        if (!doctor) return res.status(404).json({ message: "No doctor available" });

        const problem = await Problem.create({
            patientId: req.user._id,
            doctorId: doctor._id,
            problemType,
            description,
            duration,
            notes
        });

        res.status(201).json(problem);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// View own prescriptions
exports.getPrescriptions = async (req, res) => {
    try {
        const prescriptions = await Prescription.find({ patientId: req.user._id });
        res.json(prescriptions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
