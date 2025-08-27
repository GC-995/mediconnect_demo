import React, { useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  MenuItem,
  Link,
} from "@mui/material";
import axios from "axios";
import { useNavigate, Link as RouterLink } from "react-router-dom";

const SPECIALITIES = [
  { value: "general", label: "General Physician" },
  { value: "gyanae", label: "Gyanae" },
  { value: "ent", label: "ENT" },
  { value: "physiotherapist", label: "Physiotherapist" },
  { value: "dentist", label: "Dentist" },
  { value: "ortho", label: "Ortho" },
  { value: "derma", label: "Derma" },
];

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("patient");
  const [speciality, setSpeciality] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const requestBody =
        role === "doctor"
          ? { name, email, password, role, speciality }
          : { name, email, password, role };

      await axios.post("http://localhost:5000/api/auth/register", requestBody);
      setSuccess("Registration successful. You can login now.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Box maxWidth={400} mx="auto">
      <Typography variant="h4" mb={3} textAlign="center">
        MediConnect Register
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <form onSubmit={handleSubmit} noValidate>
        <TextField
          fullWidth
          margin="normal"
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextField
          fullWidth
          margin="normal"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          select
          label="Role"
          fullWidth
          margin="normal"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <MenuItem value="patient">Patient</MenuItem>
          <MenuItem value="doctor">Doctor</MenuItem>
        </TextField>
        {role === "doctor" && (
          <TextField
            select
            label="Speciality"
            fullWidth
            margin="normal"
            required
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
          >
            {SPECIALITIES.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        )}
        <TextField
          fullWidth
          margin="normal"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          inputProps={{ minLength: 6 }}
          helperText="Password should be at least 6 characters"
        />
        <Button fullWidth variant="contained" type="submit" sx={{ mt: 2, mb: 1 }}>
          Register
        </Button>
      </form>
      <Typography textAlign="center">
        Already have an account?{" "}
        <Link component={RouterLink} to="/login">
          Login here
        </Link>
      </Typography>
    </Box>
  );
};

export default RegisterPage;
