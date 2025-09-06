import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Alert
} from "@mui/material";

const genders = ["male", "female", "other"];

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [problems, setProblems] = useState([]);
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("mediconnectToken");
        const res = await axios.get("/api/patients/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
        setForm(res.data);
      } catch (err) {
        setMsg({ type: "error", text: "Failed to load profile." });
      }
    };

    const fetchProblems = async () => {
      try {
        const token = localStorage.getItem("mediconnectToken");
        const res = await axios.get("/api/patients/problems", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProblems(res.data);
      } catch (err) {
        console.error("Failed to load problems", err);
      }
    };

    const fetchReminders = async () => {
      try {
        const token = localStorage.getItem("mediconnectToken");
        const res = await axios.get("/api/patients/medicine-reminders", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setReminders(res.data);
      } catch (err) {
        console.error("Failed to load reminders", err);
      }
    };

    fetchProfile();
    fetchProblems();
    fetchReminders();
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("mediconnectToken");
      const res = await axios.put("/api/patients/profile", form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
      setMsg({ type: "success", text: "Profile updated." });
      setEdit(false);
    } catch (err) {
      setMsg({ type: "error", text: "Update failed." });
    }
  };

  if (!profile) return <Typography>Loading...</Typography>;

  return (
    <Box maxWidth={600} mx="auto" mt={4}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={2}>Patient Profile</Typography>
        {msg.text && (
          <Alert severity={msg.type} sx={{ mb: 2 }}>
            {msg.text}
          </Alert>
        )}

        {!edit ? (
          <>
            <Typography>Name: {profile.name}</Typography>
            <Typography>Email: {profile.email}</Typography>
            <Typography>Phone: {profile.phone || "—"}</Typography>
            <Typography>Age: {profile.age || "—"}</Typography>
            <Typography>Gender: {profile.gender || "—"}</Typography>
            <Button variant="outlined" sx={{ mt: 2 }} onClick={() => setEdit(true)}>
              Edit Profile
            </Button>
          </>
        ) : (
          <>
            <TextField
              label="Name"
              name="name"
              value={form.name || ""}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Phone"
              name="phone"
              value={form.phone || ""}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Age"
              name="age"
              type="number"
              value={form.age || ""}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
            <TextField
              select
              label="Gender"
              name="gender"
              value={form.gender || ""}
              onChange={handleChange}
              fullWidth
              margin="normal"
            >
              {genders.map(g => (
                <MenuItem value={g} key={g}>{g}</MenuItem>
              ))}
            </TextField>
            <Box mt={2}>
              <Button variant="contained" onClick={handleSave} sx={{ mr: 2 }}>
                Save
              </Button>
              <Button variant="outlined" onClick={() => setEdit(false)}>
                Cancel
              </Button>
            </Box>
          </>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Medical History
        </Typography>
        {problems.length > 0 ? (
          <List>
            {problems.map((problem) => (
              <ListItem key={problem._id}>
                <ListItemText
                  primary={`${problem.problemType}: ${problem.description}`}
                  secondary={`Submitted: ${new Date(problem.createdAt).toLocaleDateString()} | Duration: ${problem.duration}`}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography>No medical history.</Typography>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Medicine Reminders
        </Typography>
        {reminders.length > 0 ? (
          <List>
            {reminders.map((reminder) => (
              <ListItem key={reminder._id}>
                <ListItemText
                  primary={`${reminder.medicineName} - ${reminder.dosage}`}
                  secondary={`Times: ${reminder.times.join(", ")} | From: ${new Date(reminder.startDate).toLocaleDateString()} To: ${new Date(reminder.endDate).toLocaleDateString()}`}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography>No medicine reminders.</Typography>
        )}
      </Paper>
    </Box>
  );
};

export default Profile;
