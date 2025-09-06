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
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Chip,
  Grid
} from "@mui/material";
import { CheckCircle, Add } from "@mui/icons-material";

const MedicineReminder = () => {
  const [reminders, setReminders] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    medicineName: "",
    dosage: "",
    times: "",
    startDate: "",
    endDate: ""
  });
  const [msg, setMsg] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const token = localStorage.getItem("mediconnectToken");
      const res = await axios.get("/api/patients/medicine-reminders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReminders(res.data);
    } catch (err) {
      setMsg({ type: "error", text: "Failed to load reminders." });
    }
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("mediconnectToken");
      const timesArray = form.times.split(",").map(t => t.trim());
      const reminderData = { ...form, times: timesArray };

      await axios.post("/api/patients/medicine-reminders", reminderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMsg({ type: "success", text: "Reminder created successfully." });
      setOpen(false);
      setForm({ medicineName: "", dosage: "", times: "", startDate: "", endDate: "" });
      fetchReminders();
    } catch (err) {
      setMsg({ type: "error", text: "Failed to create reminder." });
    }
  };

  const markAsTaken = async (id) => {
    try {
      const token = localStorage.getItem("mediconnectToken");
      await axios.put(`/api/patients/medicine-reminders/${id}`, {
        $push: { takenDates: new Date() }
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchReminders();
    } catch (err) {
      setMsg({ type: "error", text: "Failed to mark as taken." });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed": return "success";
      case "Missed": return "error";
      default: return "primary";
    }
  };

  return (
    <Box maxWidth={800} mx="auto" mt={4}>
      <Paper sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5">Medicine Reminders</Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpen(true)}
          >
            Add Reminder
          </Button>
        </Box>

        {msg.text && (
          <Alert severity={msg.type} sx={{ mb: 2 }}>
            {msg.text}
          </Alert>
        )}

        <List>
          {reminders.map((reminder) => (
            <ListItem key={reminder._id} divider>
              <ListItemText
                primary={`${reminder.medicineName} - ${reminder.dosage}`}
                secondary={
                  <>
                    Times: {reminder.times.join(", ")}<br />
                    {new Date(reminder.startDate).toLocaleDateString()} to {new Date(reminder.endDate).toLocaleDateString()}
                  </>
                }
              />
              <ListItemSecondaryAction>
                <Chip
                  label={reminder.status}
                  color={getStatusColor(reminder.status)}
                  size="small"
                  sx={{ mr: 1 }}
                />
                <IconButton
                  edge="end"
                  onClick={() => markAsTaken(reminder._id)}
                  color="primary"
                >
                  <CheckCircle />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>

        {reminders.length === 0 && (
          <Typography>No medicine reminders yet.</Typography>
        )}
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Medicine Reminder</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                label="Medicine Name"
                name="medicineName"
                value={form.medicineName}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Dosage"
                name="dosage"
                value={form.dosage}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Times (comma separated, e.g., 08:00, 14:00, 20:00)"
                name="times"
                value={form.times}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Start Date"
                name="startDate"
                type="date"
                value={form.startDate}
                onChange={handleChange}
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="End Date"
                name="endDate"
                type="date"
                value={form.endDate}
                onChange={handleChange}
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MedicineReminder;
