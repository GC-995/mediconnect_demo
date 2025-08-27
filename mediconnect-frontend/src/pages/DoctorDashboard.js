// import React, { useState, useEffect } from "react";
// import {
//   Typography,
//   Box,
//   Button,
//   List,
//   ListItem,
//   ListItemText,
//   TextField,
//   Alert,
//   Paper,
// } from "@mui/material";
// import axios from "axios";
// import { useAuth } from "../contexts/AuthContext";

// const DoctorDashboard = () => {
//   const { user, logout } = useAuth();

//   const [problems, setProblems] = useState([]);
//   const [selectedProblem, setSelectedProblem] = useState(null);
//   const [medicines, setMedicines] = useState([{ name: "", dosage: "", frequency: "" }]);
//   const [routines, setRoutines] = useState([{ activity: "", timing: "" }]);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const fetchProblems = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/doctors/problems");
//       setProblems(res.data);
//     } catch (err) {
//       setError("Failed to load problems");
//     }
//   };

//   useEffect(() => {
//     fetchProblems();
//   }, []);

//   const handleAddMedicine = () =>
//     setMedicines([...medicines, { name: "", dosage: "", frequency: "" }]);
//   const handleRemoveMedicine = (index) =>
//     setMedicines(medicines.filter((_, i) => i !== index));
//   const handleMedicineChange = (index, field, value) => {
//     const newMeds = [...medicines];
//     newMeds[index][field] = value;
//     setMedicines(newMeds);
//   };

//   const handleAddRoutine = () => setRoutines([...routines, { activity: "", timing: "" }]);
//   const handleRemoveRoutine = (index) => setRoutines(routines.filter((_, i) => i !== index));
//   const handleRoutineChange = (index, field, value) => {
//     const newRouts = [...routines];
//     newRouts[index][field] = value;
//     setRoutines(newRouts);
//   };

//   const handleSubmitPrescription = async () => {
//     setError("");
//     setSuccess("");
//     if (!selectedProblem) {
//       setError("Select a problem case first");
//       return;
//     }
//     // Validate at least one medicine and routine filled
//     if (medicines.length === 0 || medicines.some(m => !m.name || !m.dosage || !m.frequency)) {
//       setError("Please fill all medicine fields");
//       return;
//     }
//     if (routines.length === 0 || routines.some(r => !r.activity || !r.timing)) {
//       setError("Please fill all routine fields");
//       return;
//     }
//     try {
//       await axios.post("http://localhost:5000/api/doctors/prescribe", {
//         caseId: selectedProblem._id,
//         medicines,
//         routines,
//       });
//       setSuccess("Prescription submitted successfully");
//       setSelectedProblem(null);
//       setMedicines([{ name: "", dosage: "", frequency: "" }]);
//       setRoutines([{ activity: "", timing: "" }]);
//       fetchProblems();
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to submit prescription");
//     }
//   };

//   return (
//     <Box>
//       <Typography variant="h4" mb={2}>
//         Welcome, Dr. {user.name}
//       </Typography>
//       <Button variant="outlined" color="error" sx={{ mb: 3 }} onClick={logout}>
//         Logout
//       </Button>

//       <Typography variant="h6" mb={1}>
//         Assigned Medical Problems
//       </Typography>

//       {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
//       {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

//       <List sx={{ maxHeight: 300, overflowY: "auto", mb: 3, border: "1px solid #ccc", borderRadius: 1 }}>
//         {problems.length === 0 && (
//           <Typography textAlign="center" p={2}>
//             No pending problems assigned.
//           </Typography>
//         )}
//         {problems.map((p) => (
//           <ListItem
//             key={p._id}
//             button
//             selected={selectedProblem?._id === p._id}
//             onClick={() => setSelectedProblem(p)}
//           >
//             <ListItemText
//               primary={`Patient: ${p.patientId.name}`}
//               secondary={`Problem: ${p.description} | Duration: ${p.duration}`}
//             />
//           </ListItem>
//         ))}
//       </List>

//       {selectedProblem && (
//         <Paper sx={{ p: 2 }}>
//           <Typography variant="h6" gutterBottom>
//             Prescription for {selectedProblem.patientId.name}'s Problem
//           </Typography>

//           <Typography variant="subtitle2" gutterBottom>
//             {selectedProblem.description} <br />
//             Notes: {selectedProblem.notes || "None"}
//           </Typography>

//           <Typography variant="subtitle1" mt={2}>
//             Medicines
//           </Typography>
//           {medicines.map((med, i) => (
//             <Box key={i} display="flex" gap={1} mb={1}>
//               <TextField
//                 label="Name"
//                 value={med.name}
//                 required
//                 onChange={(e) => handleMedicineChange(i, "name", e.target.value)}
//                 fullWidth
//               />
//               <TextField
//                 label="Dosage"
//                 value={med.dosage}
//                 required
//                 onChange={(e) => handleMedicineChange(i, "dosage", e.target.value)}
//                 fullWidth
//               />
//               <TextField
//                 label="Frequency"
//                 value={med.frequency}
//                 required
//                 onChange={(e) => handleMedicineChange(i, "frequency", e.target.value)}
//                 fullWidth
//               />
//               <Button
//                 color="error"
//                 onClick={() => handleRemoveMedicine(i)}
//                 disabled={medicines.length === 1}
//               >
//                 Remove
//               </Button>
//             </Box>
//           ))}
//           <Button onClick={handleAddMedicine} sx={{ mb: 2 }}>
//             Add Medicine
//           </Button>

//           <Typography variant="subtitle1" mt={2}>
//             Routines
//           </Typography>
//           {routines.map((r, i) => (
//             <Box key={i} display="flex" gap={1} mb={1}>
//               <TextField
//                 label="Activity"
//                 value={r.activity}
//                 required
//                 onChange={(e) => handleRoutineChange(i, "activity", e.target.value)}
//                 fullWidth
//               />
//               <TextField
//                 label="Timing"
//                 value={r.timing}
//                 required
//                 onChange={(e) => handleRoutineChange(i, "timing", e.target.value)}
//                 fullWidth
//               />
//               <Button
//                 color="error"
//                 onClick={() => handleRemoveRoutine(i)}
//                 disabled={routines.length === 1}
//               >
//                 Remove
//               </Button>
//             </Box>
//           ))}
//           <Button onClick={handleAddRoutine}>Add Routine</Button>

//           <Box mt={3}>
//             <Button variant="contained" onClick={handleSubmitPrescription}>
//               Submit Prescription
//             </Button>
//           </Box>
//         </Paper>
//       )}
//     </Box>
//   );
// };

// export default DoctorDashboard;


// import React, { useState, useEffect } from "react";
// import {
//   Typography,
//   Box,
//   Button,
//   List,
//   ListItem,
//   ListItemText,
//   TextField,
//   Alert,
//   Paper,
// } from "@mui/material";
// import axios from "axios";
// import { useAuth } from "../contexts/AuthContext";

// const DoctorDashboard = () => {
//   const { user, logout } = useAuth();

//   const [problems, setProblems] = useState([]);
//   const [selectedProblem, setSelectedProblem] = useState(null);
//   const [medicines, setMedicines] = useState([{ name: "", dosage: "", frequency: "" }]);
//   const [routines, setRoutines] = useState([{ activity: "", timing: "" }]);
//   const [appointments, setAppointments] = useState([]);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // Fetch assigned problems
//   const fetchProblems = async () => {
//     try {
//       const token = localStorage.getItem("mediconnectToken");
//       const res = await axios.get("http://localhost:5000/api/doctors/problems", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProblems(res.data);
//     } catch (err) {
//       setError("Failed to load problems");
//     }
//   };

//   // Fetch assigned appointments
//   const fetchAppointments = async () => {
//     try {
//       const token = localStorage.getItem("mediconnectToken");
//       const res = await axios.get("http://localhost:5000/api/doctors/appointments", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setAppointments(res.data);
//     } catch (err) {
//       setError("Failed to load appointments");
//     }
//   };

//   useEffect(() => {
//     fetchProblems();
//     fetchAppointments();
//   }, []);

//   const handleAddMedicine = () =>
//     setMedicines([...medicines, { name: "", dosage: "", frequency: "" }]);
//   const handleRemoveMedicine = (index) =>
//     setMedicines(medicines.filter((_, i) => i !== index));
//   const handleMedicineChange = (index, field, value) => {
//     const newMeds = [...medicines];
//     newMeds[index][field] = value;
//     setMedicines(newMeds);
//   };

//   const handleAddRoutine = () => setRoutines([...routines, { activity: "", timing: "" }]);
//   const handleRemoveRoutine = (index) => setRoutines(routines.filter((_, i) => i !== index));
//   const handleRoutineChange = (index, field, value) => {
//     const newRouts = [...routines];
//     newRouts[index][field] = value;
//     setRoutines(newRouts);
//   };

//   const handleSubmitPrescription = async () => {
//     setError("");
//     setSuccess("");
//     if (!selectedProblem) {
//       setError("Select a problem case first");
//       return;
//     }
//     if (medicines.length === 0 || medicines.some(m => !m.name || !m.dosage || !m.frequency)) {
//       setError("Please fill all medicine fields");
//       return;
//     }
//     if (routines.length === 0 || routines.some(r => !r.activity || !r.timing)) {
//       setError("Please fill all routine fields");
//       return;
//     }
//     try {
//       const token = localStorage.getItem("mediconnectToken");
//       await axios.post(
//         "http://localhost:5000/api/doctors/prescribe",
//         {
//           caseId: selectedProblem._id,
//           medicines,
//           routines,
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setSuccess("Prescription submitted successfully");
//       setSelectedProblem(null);
//       setMedicines([{ name: "", dosage: "", frequency: "" }]);
//       setRoutines([{ activity: "", timing: "" }]);
//       fetchProblems();
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to submit prescription");
//     }
//   };

//   return (
//     <Box>
//       <Typography variant="h4" mb={2}>
//         Welcome, Dr. {user.name}
//       </Typography>
//       <Button variant="outlined" color="error" sx={{ mb: 3 }} onClick={logout}>
//         Logout
//       </Button>

//       {/* Assigned Problems */}
//       <Typography variant="h6" mb={1}>
//         Assigned Medical Problems
//       </Typography>
//       {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
//       {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
//       <List sx={{ maxHeight: 300, overflowY: "auto", mb: 3, border: "1px solid #ccc", borderRadius: 1 }}>
//         {problems.length === 0 && (
//           <Typography textAlign="center" p={2}>
//             No pending problems assigned.
//           </Typography>
//         )}
//         {problems.map((p) => (
//           <ListItem
//             key={p._id}
//             button
//             selected={selectedProblem?._id === p._id}
//             onClick={() => setSelectedProblem(p)}
//           >
//             <ListItemText
//               primary={`Patient: ${p.patientId.name}`}
//               secondary={`Problem: ${p.description} | Duration: ${p.duration}`}
//             />
//           </ListItem>
//         ))}
//       </List>

//       {/* Prescription Form */}
//       {selectedProblem && (
//         <Paper sx={{ p: 2 }}>
//           <Typography variant="h6" gutterBottom>
//             Prescription for {selectedProblem.patientId.name}'s Problem
//           </Typography>
//           <Typography variant="subtitle2" gutterBottom>
//             {selectedProblem.description} <br />
//             Notes: {selectedProblem.notes || "None"}
//           </Typography>

//           <Typography variant="subtitle1" mt={2}>
//             Medicines
//           </Typography>
//           {medicines.map((med, i) => (
//             <Box key={i} display="flex" gap={1} mb={1}>
//               <TextField
//                 label="Name"
//                 value={med.name}
//                 required
//                 onChange={(e) => handleMedicineChange(i, "name", e.target.value)}
//                 fullWidth
//               />
//               <TextField
//                 label="Dosage"
//                 value={med.dosage}
//                 required
//                 onChange={(e) => handleMedicineChange(i, "dosage", e.target.value)}
//                 fullWidth
//               />
//               <TextField
//                 label="Frequency"
//                 value={med.frequency}
//                 required
//                 onChange={(e) => handleMedicineChange(i, "frequency", e.target.value)}
//                 fullWidth
//               />
//               <Button
//                 color="error"
//                 onClick={() => handleRemoveMedicine(i)}
//                 disabled={medicines.length === 1}
//               >
//                 Remove
//               </Button>
//             </Box>
//           ))}
//           <Button onClick={handleAddMedicine} sx={{ mb: 2 }}>
//             Add Medicine
//           </Button>

//           <Typography variant="subtitle1" mt={2}>
//             Routines
//           </Typography>
//           {routines.map((r, i) => (
//             <Box key={i} display="flex" gap={1} mb={1}>
//               <TextField
//                 label="Activity"
//                 value={r.activity}
//                 required
//                 onChange={(e) => handleRoutineChange(i, "activity", e.target.value)}
//                 fullWidth
//               />
//               <TextField
//                 label="Timing"
//                 value={r.timing}
//                 required
//                 onChange={(e) => handleRoutineChange(i, "timing", e.target.value)}
//                 fullWidth
//               />
//               <Button
//                 color="error"
//                 onClick={() => handleRemoveRoutine(i)}
//                 disabled={routines.length === 1}
//               >
//                 Remove
//               </Button>
//             </Box>
//           ))}
//           <Button onClick={handleAddRoutine}>Add Routine</Button>

//           <Box mt={3}>
//             <Button variant="contained" onClick={handleSubmitPrescription}>
//               Submit Prescription
//             </Button>
//           </Box>
//         </Paper>
//       )}

//       {/* Assigned Appointments */}
//       <Typography variant="h6" mb={1} mt={4}>
//         Assigned Appointments
//       </Typography>
//       {appointments.length === 0 && (
//         <Typography textAlign="center" p={2}>
//           No appointments assigned.
//         </Typography>
//       )}
//       <List sx={{ maxHeight: 300, overflowY: "auto", mb: 3, border: "1px solid #ccc", borderRadius: 1 }}>
//         {appointments.map((appt) => (
//           <ListItem key={appt._id}>
//             <ListItemText
//               primary={`Patient: ${appt.patientId.name}`}
//               secondary={`Date: ${new Date(appt.appointmentDate).toLocaleDateString()} | Time: ${appt.timeSlot}`}
//             />
//           </ListItem>
//         ))}
//       </List>
//     </Box>
//   );
// };

// export default DoctorDashboard;



import React, { useState, useEffect } from "react";
import {
  Typography,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  TextField,
  Alert,
  Paper,
} from "@mui/material";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

const DoctorDashboard = () => {
  const { user, logout } = useAuth();

  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", frequency: "" }]);
  const [routines, setRoutines] = useState([{ activity: "", timing: "" }]);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch assigned problems
  const fetchProblems = async () => {
    try {
      const token = localStorage.getItem("mediconnectToken");
      const res = await axios.get("http://localhost:5000/api/doctors/problems", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProblems(res.data);
    } catch (err) {
      setError("Failed to load problems");
    }
  };

  // Fetch assigned appointments
  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("mediconnectToken");
      const res = await axios.get("http://localhost:5000/api/doctors/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(res.data);
    } catch (err) {
      setError("Failed to load appointments");
    }
  };

  useEffect(() => {
    fetchProblems();
    fetchAppointments();
  }, []);

  const handleAddMedicine = () =>
    setMedicines([...medicines, { name: "", dosage: "", frequency: "" }]);
  const handleRemoveMedicine = (index) =>
    setMedicines(medicines.filter((_, i) => i !== index));
  const handleMedicineChange = (index, field, value) => {
    const newMeds = [...medicines];
    newMeds[index][field] = value;
    setMedicines(newMeds);
  };

  const handleAddRoutine = () => setRoutines([...routines, { activity: "", timing: "" }]);
  const handleRemoveRoutine = (index) => setRoutines(routines.filter((_, i) => i !== index));
  const handleRoutineChange = (index, field, value) => {
    const newRouts = [...routines];
    newRouts[index][field] = value;
    setRoutines(newRouts);
  };

  const handleSubmitPrescription = async () => {
    setError("");
    setSuccess("");
    if (!selectedProblem) {
      setError("Select a problem case first");
      return;
    }
    if (medicines.length === 0 || medicines.some(m => !m.name || !m.dosage || !m.frequency)) {
      setError("Please fill all medicine fields");
      return;
    }
    if (routines.length === 0 || routines.some(r => !r.activity || !r.timing)) {
      setError("Please fill all routine fields");
      return;
    }
    try {
      const token = localStorage.getItem("mediconnectToken");
      await axios.post(
        "http://localhost:5000/api/doctors/prescribe",
        {
          caseId: selectedProblem._id,
          medicines,
          routines,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess("Prescription submitted successfully");
      setSelectedProblem(null);
      setMedicines([{ name: "", dosage: "", frequency: "" }]);
      setRoutines([{ activity: "", timing: "" }]);
      fetchProblems();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit prescription");
    }
  };

  const handleApproveAppointment = async (apptId) => {
    setError("");
    try {
      const token = localStorage.getItem("mediconnectToken");
      await axios.patch(
        `http://localhost:5000/api/doctors/appointments/${apptId}/status`,
        { status: "approved" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchAppointments();
    } catch (err) {
      setError("Failed to approve appointment");
    }
  };

  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Welcome, Dr. {user.name}
      </Typography>
      <Button variant="outlined" color="error" sx={{ mb: 3 }} onClick={logout}>
        Logout
      </Button>

      {/* Assigned Problems */}
      <Typography variant="h6" mb={1}>
        Assigned Medical Problems
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <List sx={{ maxHeight: 300, overflowY: "auto", mb: 3, border: "1px solid #ccc", borderRadius: 1 }}>
        {problems.length === 0 && (
          <Typography textAlign="center" p={2}>
            No pending problems assigned.
          </Typography>
        )}
        {problems.map((p) => (
          <ListItem
            key={p._id}
            button
            selected={selectedProblem?._id === p._id}
            onClick={() => setSelectedProblem(p)}
          >
            <ListItemText
              primary={`Patient: ${p.patientId.name}`}
              secondary={`Problem: ${p.description} | Duration: ${p.duration}`}
            />
          </ListItem>
        ))}
      </List>

      {/* Prescription Form */}
      {selectedProblem && (
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Prescription for {selectedProblem.patientId.name}'s Problem
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            {selectedProblem.description} <br />
            Notes: {selectedProblem.notes || "None"}
          </Typography>

          <Typography variant="subtitle1" mt={2}>
            Medicines
          </Typography>
          {medicines.map((med, i) => (
            <Box key={i} display="flex" gap={1} mb={1}>
              <TextField
                label="Name"
                value={med.name}
                required
                onChange={(e) => handleMedicineChange(i, "name", e.target.value)}
                fullWidth
              />
              <TextField
                label="Dosage"
                value={med.dosage}
                required
                onChange={(e) => handleMedicineChange(i, "dosage", e.target.value)}
                fullWidth
              />
              <TextField
                label="Frequency"
                value={med.frequency}
                required
                onChange={(e) => handleMedicineChange(i, "frequency", e.target.value)}
                fullWidth
              />
              <Button
                color="error"
                onClick={() => handleRemoveMedicine(i)}
                disabled={medicines.length === 1}
              >
                Remove
              </Button>
            </Box>
          ))}
          <Button onClick={handleAddMedicine} sx={{ mb: 2 }}>
            Add Medicine
          </Button>

          <Typography variant="subtitle1" mt={2}>
            Routines
          </Typography>
          {routines.map((r, i) => (
            <Box key={i} display="flex" gap={1} mb={1}>
              <TextField
                label="Activity"
                value={r.activity}
                required
                onChange={(e) => handleRoutineChange(i, "activity", e.target.value)}
                fullWidth
              />
              <TextField
                label="Timing"
                value={r.timing}
                required
                onChange={(e) => handleRoutineChange(i, "timing", e.target.value)}
                fullWidth
              />
              <Button
                color="error"
                onClick={() => handleRemoveRoutine(i)}
                disabled={routines.length === 1}
              >
                Remove
              </Button>
            </Box>
          ))}
          <Button onClick={handleAddRoutine}>Add Routine</Button>

          <Box mt={3}>
            <Button variant="contained" onClick={handleSubmitPrescription}>
              Submit Prescription
            </Button>
          </Box>
        </Paper>
      )}

      {/* Assigned Appointments */}
      <Typography variant="h6" mb={1} mt={4}>
        Assigned Appointments
      </Typography>
      {appointments.length === 0 && (
        <Typography textAlign="center" p={2}>
          No appointments assigned.
        </Typography>
      )}
      <List sx={{ maxHeight: 300, overflowY: "auto", mb: 3, border: "1px solid #ccc", borderRadius: 1 }}>
        {appointments.map((appt) => (
          <ListItem key={appt._id} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <ListItemText
              primary={`Patient: ${appt.patientId.name}`}
              secondary={`Date: ${new Date(appt.appointmentDate).toLocaleDateString()} | Time: ${appt.timeSlot} | Status: ${appt.status}`}
            />
            {appt.status === "pending" && (
              <Button
                variant="contained"
                color="success"
                onClick={() => handleApproveAppointment(appt._id)}
              >
                Approve
              </Button>
            )}
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default DoctorDashboard;
