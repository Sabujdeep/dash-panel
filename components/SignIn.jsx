import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  TextField,
  Typography,
  Divider,
} from "@mui/material";
import bcrypt from "bcryptjs";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storedUser = Cookies.get("user");
    if (!storedUser) {
      setError("No user found. Please sign up.");
      return;
    }

    const user = JSON.parse(storedUser);

    if (user.email !== email) {
      setError("Invalid email or password");
      return;
    }

    const isMatch = await bcrypt.compare(password, user.hashedPassword);
    if (!isMatch) {
      setError("Invalid email or password");
      return;
    }

    // Auth success
    Cookies.set("isAuthenticated", "true", { expires: 1 });
    Cookies.set("loggedInUser", email, { expires: 1 });

    setError("");
    navigate("/");
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
        <Card sx={{ width: "100%", p: 4 }}>
          <Typography variant="h4" textAlign="center" mb={2}>
            Sign In
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && (
              <Typography color="error" mt={1}>
                {error}
              </Typography>
            )}

            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
              Sign In
            </Button>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Typography textAlign="Right" mt={2}>
                Don't have an account?
              </Typography>

              <Button
                variant="outlined"
                sx={{ mt: 1, marginLeft: "auto" }}
                onClick={() => navigate("/signup")}
              >
                Sign In
              </Button>
            </div>
          </Box>
        </Card>
      </Box>
    </Container>
  );
}
