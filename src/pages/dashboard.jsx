import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Avatar,
  Grid,
  Card,
  CardContent,
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  LogoutOutlined as LogoutIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getCurrentUser } from "../services/authService";

function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout, loading } = useAuth();
  const [userDetails, setUserDetails] = useState(null);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [error, setError] = useState("");

  /**
   * Effect: Verify user authentication and redirect if not authenticated
   * This ensures only logged-in users can access the dashboard
   */
  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    } else if (user) {
      // Store current user details
      setUserDetails(getCurrentUser());
    }
  }, [user, loading, navigate]);

  /**
   * Handle user logout
   * Clears user state from AuthContext and redirects to login page
   */
  const handleLogout = async () => {
    setLogoutLoading(true);
    setError("");
    try {
      await logout();
      navigate("/login");
    } catch{
      setError("Failed to logout. Please try again.");
      setLogoutLoading(false);
    }
  };

  // Show loading spinner while authentication is being verified
  if (loading) {
    return (
      <Container component="main" maxWidth="md">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  // Render dashboard content only if user is authenticated
  if (!user) {
    return null; // useEffect will redirect to login
  }

  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          minHeight: "100vh",
          paddingY: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header Section */}
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            marginBottom: 4,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            borderRadius: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: "secondary.main",
                  fontSize: "2rem",
                }}
              >
                {user?.displayName?.[0]?.toUpperCase() || (
                  <PersonIcon sx={{ fontSize: "2rem" }} />
                )}
              </Avatar>
              <Box>
                <Typography component="h1" variant="h4" gutterBottom>
                  Welcome, {user?.displayName || "User"}!
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Logged in as: {user?.email}
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              color="error"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              disabled={logoutLoading}
              sx={{
                backgroundColor: "rgba(255,255,255,0.2)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.3)" },
              }}
            >
              {logoutLoading ? "Logging out..." : "Logout"}
            </Button>
          </Box>
        </Paper>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ marginBottom: 3 }}>
            {error}
          </Alert>
        )}

        {/* User Information Cards */}
        <Grid container spacing={3} sx={{ marginBottom: 4 }}>
          {/* User Name Card */}
          <Grid item xs={12} sm={6} md={4}>
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PersonIcon
                    sx={{ color: "primary.main", fontSize: "2rem" }}
                  />
                  <Box>
                    <Typography color="textSecondary" variant="caption">
                      Username
                    </Typography>
                    <Typography variant="h6">
                      {user?.displayName || "N/A"}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Email Card */}
          <Grid item xs={12} sm={6} md={4}>
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <EmailIcon sx={{ color: "primary.main", fontSize: "2rem" }} />
                  <Box>
                    <Typography color="textSecondary" variant="caption">
                      Email
                    </Typography>
                    <Typography variant="h6" noWrap>
                      {user?.email || "N/A"}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Account Created Card */}
          <Grid item xs={12} sm={6} md={4}>
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CalendarIcon
                    sx={{ color: "primary.main", fontSize: "2rem" }}
                  />
                  <Box>
                    <Typography color="textSecondary" variant="caption">
                      Account Created
                    </Typography>
                    <Typography variant="h6">
                      {user?.metadata?.creationTime
                        ? new Date(
                            user.metadata.creationTime
                          ).toLocaleDateString()
                        : "N/A"}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Account Information Section */}
        <Paper elevation={2} sx={{ padding: 3, marginBottom: 4 }}>
          <Typography variant="h6" gutterBottom>
            Account Details
          </Typography>
          <Divider sx={{ marginBottom: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography color="textSecondary" variant="caption">
                User ID
              </Typography>
              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                {user?.uid || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography color="textSecondary" variant="caption">
                Authentication Method
              </Typography>
              <Typography variant="body2">
                {user?.providerData?.[0]?.providerId === "google.com"
                  ? "Google Sign-In"
                  : "Email & Password"}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography color="textSecondary" variant="caption">
                Email Verified
              </Typography>
              <Typography variant="body2">
                {user?.emailVerified ? "Yes ✓" : "No"}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography color="textSecondary" variant="caption">
                Last Sign-In
              </Typography>
              <Typography variant="body2">
                {user?.metadata?.lastSignInTime
                  ? new Date(user.metadata.lastSignInTime).toLocaleString()
                  : "N/A"}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Welcome Message Section */}
        <Paper
          elevation={1}
          sx={{
            padding: 3,
            background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Getting Started
          </Typography>
          <Typography variant="body2" color="textSecondary" paragraph>
            You have successfully logged in to your account. From here, you can:
          </Typography>
          <Box component="ul" sx={{ paddingLeft: 2 }}>
            <Typography component="li" variant="body2" sx={{ marginBottom: 1 }}>
              View and manage your profile information
            </Typography>
            <Typography component="li" variant="body2" sx={{ marginBottom: 1 }}>
              Access your account settings
            </Typography>
            <Typography component="li" variant="body2" sx={{ marginBottom: 1 }}>
              Logout securely when you're done
            </Typography>
          </Box>
          <Typography
            variant="caption"
            color="textSecondary"
            sx={{ marginTop: 2, display: "block" }}
          >
            For security purposes, please logout when using a shared device.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}

export default DashboardPage;
