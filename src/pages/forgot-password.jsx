import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Container,
  Typography,
  Paper,
  Avatar,
  Alert,
} from "@mui/material";
import { MailOutline as MailIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { sendPasswordReset } from "../services/authService";

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const validateEmail = () => {
    if (!email.trim()) {
      setError("Email is required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateEmail()) {
      return;
    }

    setLoading(true);
    try {
        await sendPasswordReset(email);
      setSuccessMessage(
        `Password reset link has been sent to ${email}. Please check your email and follow the instructions.`
      );
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      setError(err.message || "Failed to send reset email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="sm">
      <Paper
        elevation={10}
        sx={{
          padding: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderRadius: 3,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          minHeight: "100vh",
          justifyContent: "center",
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
          <MailIcon />
        </Avatar>
        <Typography component="h1" variant="h4" gutterBottom>
          Reset Password
        </Typography>
        <Typography
          variant="body2"
          sx={{ mb: 3, opacity: 0.9, textAlign: "center" }}
        >
          Enter your email address and we'll send you a link to reset your
          password.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
            {error}
          </Alert>
        )}

        {successMessage && (
          <Alert severity="success" sx={{ width: "100%", mb: 2 }}>
            {successMessage}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ mt: 1, width: "100%" }}
        >
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            disabled={loading || !!successMessage}
            sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: 1 }}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{ style: { color: "white" } }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading || !!successMessage}
            sx={{
              mt: 3,
              mb: 2,
              bgcolor: "primary.main",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </Button>

          <Button
            fullWidth
            variant="outlined"
            onClick={() => navigate("/login")}
            disabled={loading}
            sx={{
              color: "white",
              borderColor: "white",
              "&:hover": {
                borderColor: "primary.light",
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            Back to Login
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default ForgotPasswordPage;
