import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Container,
  Typography,
  Paper,
  Avatar,
  Alert,
  InputAdornment,
  IconButton,
  LinearProgress,
} from "@mui/material";
import {
  LockReset as LockResetIcon,
  Visibility,
  VisibilityOff,
  CheckCircle,
  Cancel,
} from "@mui/icons-material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { confirmPasswordResetWithCode } from "../services/authService";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const code = searchParams.get("oobCode"); // Firebase uses "oobCode" for password reset tokens
//   const token = searchParams.get("token");
//   const email = searchParams.get("email");

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [tokenValid, setTokenValid] = useState(null);
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Verify token on component mount
  useEffect(() => {
    if (!code) {
      setErrors({ submit: "Invalid or missing reset link." });
      setTokenValid(false);
    } else {
      setTokenValid(true);
    }
  }, [code]);

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/\d/.test(password)) strength += 12.5;
    if (/[!@#$%^&*]/.test(password)) strength += 12.5;
    return strength;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "password") {
      setPasswordStrength(calculatePasswordStrength(value));
    }

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await confirmPasswordResetWithCode(code, formData.password);
      setSuccessMessage(
        "Password has been reset successfully! Redirecting to login..."
      );
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        submit: err.message || "Failed to reset password. Please try again.",
      }));
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return "#f44336";
    if (passwordStrength < 50) return "#ff9800";
    if (passwordStrength < 75) return "#2196f3";
    return "#4caf50";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 25) return "Weak";
    if (passwordStrength < 50) return "Fair";
    if (passwordStrength < 75) return "Good";
    return "Strong";
  };

  if (tokenValid === false) {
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
          <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
            {errors.submit}
          </Alert>
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate("/forgot-password")}
            sx={{ mt: 2, bgcolor: "primary.main" }}
          >
            Request New Reset Link
          </Button>
        </Paper>
      </Container>
    );
  }

  if (tokenValid === null) {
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
          <Typography variant="h6">Verifying reset link...</Typography>
        </Paper>
      </Container>
    );
  }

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
          <LockResetIcon />
        </Avatar>
        <Typography component="h1" variant="h4" gutterBottom>
          Create New Password
        </Typography>
        <Typography
          variant="body2"
          sx={{ mb: 3, opacity: 0.9, textAlign: "center" }}
        >
          Enter your new password below.
        </Typography>

        {errors.submit && (
          <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
            {errors.submit}
          </Alert>
        )}

        {successMessage && (
          <Alert severity="success" sx={{ width: "100%", mb: 2 }}>
            {successMessage}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleResetPassword}
          sx={{ mt: 1, width: "100%" }}
        >
          {/* New Password Field */}
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="New Password"
            type={showPassword ? "text" : "password"}
            id="password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleInputChange}
            error={!!errors.password}
            helperText={errors.password}
            disabled={loading || !!successMessage}
            sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: 1 }}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{
              style: { color: "white" },
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    sx={{ color: "white" }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Password Strength Indicator */}
          {formData.password && (
            <Box sx={{ mt: 1, mb: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 0.5,
                }}
              >
                <Typography variant="caption" sx={{ color: "white" }}>
                  Password Strength:
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: getPasswordStrengthColor(), fontWeight: "bold" }}
                >
                  {getPasswordStrengthText()}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={passwordStrength}
                sx={{
                  bgcolor: "rgba(255,255,255,0.2)",
                  "& .MuiLinearProgress-bar": {
                    bgcolor: getPasswordStrengthColor(),
                  },
                }}
              />
              <Box
                sx={{
                  mt: 1,
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  {formData.password.length >= 8 ? (
                    <CheckCircle sx={{ fontSize: "1rem", color: "#4caf50" }} />
                  ) : (
                    <Cancel sx={{ fontSize: "1rem", color: "#f44336" }} />
                  )}
                  At least 8 characters
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  {/[a-z]/.test(formData.password) &&
                  /[A-Z]/.test(formData.password) ? (
                    <CheckCircle sx={{ fontSize: "1rem", color: "#4caf50" }} />
                  ) : (
                    <Cancel sx={{ fontSize: "1rem", color: "#f44336" }} />
                  )}
                  Uppercase and lowercase letters
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  {/\d/.test(formData.password) ? (
                    <CheckCircle sx={{ fontSize: "1rem", color: "#4caf50" }} />
                  ) : (
                    <Cancel sx={{ fontSize: "1rem", color: "#f44336" }} />
                  )}
                  At least one number
                </Box>
              </Box>
            </Box>
          )}

          {/* Confirm Password Field */}
          <TextField
            margin="normal"
            required
            fullWidth
            name="confirmPassword"
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            id="confirmPassword"
            autoComplete="new-password"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
            disabled={loading || !!successMessage}
            sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: 1 }}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{
              style: { color: "white" },
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClickShowConfirmPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    sx={{ color: "white" }}
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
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
            {loading ? "Resetting..." : "Reset Password"}
          </Button>

          <Button
            fullWidth
            variant="outlined"
            onClick={() => navigate("/login")}
            disabled={loading || !!successMessage}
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

export default ResetPasswordPage;
