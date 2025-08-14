import React, { useState, useEffect } from "react";
import {
  Typography,
  Box,
  Button,
  TextField,
  Alert,
  List,
  ListItem,
  ListItemText,
  Divider,
  Paper,
} from "@mui/material";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

const PatientDashboard = () => {
  const { user, logout } = useAuth();

  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [prescriptions, setPrescriptions] = useState([]);

  const fetchPrescriptions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/patients/prescriptions");
      setPrescriptions(res.data);
    } catch (err) {
      setError("Failed to load prescriptions");
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!description || !duration) {
      setError("Description and duration are required");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/patients/problems", {
        description,
        duration,
        notes,
      });
      setSuccess("Problem submitted successfully");
      setDescription("");
      setDuration("");
      setNotes("");
      fetchPrescriptions();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit problem");
    }
  };

  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Welcome, {user.name} (Patient)
      </Typography>

      <Button variant="outlined" color="error" sx={{ mb: 3 }} onClick={logout}>
        Logout
      </Button>

      <Typography variant="h6" mb={1}>
        Submit a Medical Problem
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Box component="form" onSubmit={handleSubmit} mb={4}>
        <TextField
          label="Problem Description"
          fullWidth
          required
          margin="normal"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          label="Duration"
          fullWidth
          required
          margin="normal"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
        <TextField
          label="Additional Notes"
          fullWidth
          multiline
          rows={3}
          margin="normal"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <Button type="submit" variant="contained" sx={{ mt: 1 }}>
          Submit Problem
        </Button>
      </Box>

      <Typography variant="h6" mb={1}>
        Your Prescriptions
      </Typography>
      {prescriptions.length === 0 && <Typography>No prescriptions yet.</Typography>}
      <List>
        {prescriptions.map((presc) => (
          <Paper key={presc._id} sx={{ mb: 2, p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Prescription for Problem Case: {presc.caseId}
            </Typography>
            <Typography variant="body2" mb={1}>
              Medicines:
            </Typography>
            <List sx={{ pl: 2 }}>
              {presc.medicines.map((med, index) => (
                <ListItem key={index} sx={{ pl: 0 }}>
                  <ListItemText
                    primary={`${med.name} - ${med.dosage} - ${med.frequency}`}
                  />
                </ListItem>
              ))}
            </List>
            <Typography variant="body2" mb={1}>
              Routines:
            </Typography>
            <List sx={{ pl: 2 }}>
              {presc.routines.map((rout, index) => (
                <ListItem key={index} sx={{ pl: 0 }}>
                  <ListItemText primary={`${rout.activity} at ${rout.timing}`} />
                </ListItem>
              ))}
            </List>
          </Paper>
        ))}
      </List>
    </Box>
  );
};

export default PatientDashboard;
