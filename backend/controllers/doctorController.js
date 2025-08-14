const Problem = require("../models/Problem");
const Prescription = require("../models/Prescription");

// View assigned problems
exports.getAssignedProblems = async (req, res) => {
    try {
        const problems = await Problem.find({ doctorId: req.user._id, status: "pending" })
            .populate("patientId", "name email");
        res.json(problems);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Submit prescription
exports.submitPrescription = async (req, res) => {
    const { caseId, medicines, routines } = req.body;
    try {
        const problem = await Problem.findById(caseId);
        if (!problem) return res.status(404).json({ message: "Problem not found" });

        const prescription = await Prescription.create({
            caseId,
            doctorId: req.user._id,
            patientId: problem.patientId,
            medicines,
            routines
        });

        problem.status = "prescribed";
        await problem.save();

        res.status(201).json(prescription);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
