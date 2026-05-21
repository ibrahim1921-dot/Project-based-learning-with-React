import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Container,
  Typography,
  Link,
  Checkbox,
  FormControlLabel,
  Paper,
  Avatar,
  Divider,
  IconButton,
  Alert,
  InputAdornment,
} from "@mui/material";
import {
  Google as GoogleIcon,
  LockOutlined as LockIcon,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { loginWithEmail, signInWithGoogle } from "../services/authService";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);

    try{
        await loginWithEmail(email, password);
        navigate("/dashboard");
    }catch(error){
        setError(error.message || "Login failed. Please check your credentials and try again.");
    }finally {
        setLoading(false);
    };
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");

    try{
        await signInWithGoogle();
        navigate("/dashboard");
    } catch(error){
        setError(error.message || "Google login failed. Please try again.");
    }finally{
        setLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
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
          <LockIcon />
        </Avatar>
        <Typography component="h1" variant="h4" gutterBottom>
          Welcome Back
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Sign in to your account
        </Typography>

        {error && (
          <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleLogin}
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
            onChange={(e) => setEmail(e.target.value)}
            sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: 1 }}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{ style: { color: "white" } }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          <FormControlLabel
            control={
              <Checkbox
                value={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                color="primary"
              />
            }
            label="Remember me"
            sx={{ color: "white" }}
          />
          <Button
            type="submit"
            disabled={loading}
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              mb: 2,
              bgcolor: "primary.main",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </Box>

        <Box sx={{ width: "100%", textAlign: "right", mb: 2 }}>
          <Link
            onClick={() => navigate("/forgot-password")}
            variant="body2"
            sx={{ color: "white", textDecoration: "underline" }}
          >
            Forgot password?
          </Link>
        </Box>

        <Divider
          sx={{ width: "100%", bgcolor: "rgba(255,255,255,0.3)", mb: 2 }}
        />

        <Button
          fullWidth
          variant="outlined"
          startIcon={<GoogleIcon />}
          onClick={handleGoogleLogin}
          sx={{
            mb: 2,
            color: "white",
            borderColor: "white",
            "&:hover": {
              borderColor: "primary.light",
              bgcolor: "rgba(255,255,255,0.1)",
            },
          }}
        >
          Sign in with Google
        </Button>

        <Typography variant="body2" sx={{ color: "white" }}>
          Don't have an account?{" "}
          <Link
            onClick={() => navigate("/register")}
            variant="body2"
            sx={{ color: "primary.light", textDecoration: "underline" }}
          >
            Sign up
          </Link>
        </Typography>
      </Paper>
    </Container>
  );
}

export default LoginPage;
