import {
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { Register } from "../API/authApi";

export type RegisterType = {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  password: string;
};

export default function RegisterForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const { mutate, isPending } = useMutation({
    mutationFn: () => {
      const { confirmPassword, ...payload } = formData;
      return Register(payload);
    },
    onSuccess: () => {
      toast.success("Account created successfully!");
      navigate("/login");
    },
    onError: (err: any) => {
      const message =
        err?.response?.data?.error ||
        err?.response?.data?.Error ||
        "Registration failed.";
      toast.error(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { firstName, lastName, userName, email, password, confirmPassword } = formData;

    if (!firstName || !lastName || !userName || !email || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    mutate();
  };

  return (
    <Paper sx={{ maxWidth: 500, mx: "auto", mt: 4 ,bgcolor:" light-gray",p:2,borderRadius:"10px"}}>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Typography variant="h5" sx={{textAlign:"center",fontWeight:"bold",fontSize:"bold"}}>Have Account With Us?</Typography>

          <Stack direction="row" spacing={2}>
            <TextField
              name="firstName"
              label="First Name"
              value={formData.firstName}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              name="lastName"
              label="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              fullWidth
              required
            />
          </Stack>

          <TextField
            name="userName"
            label="Username"
            value={formData.userName}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            name="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            required
          />

        <Stack direction={"row"} spacing={2}>
              <TextField
            name="password"
            label="Password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            fullWidth
            required
          />

        </Stack>
          {error && (
            <Typography color="error" fontSize={14}>
              {error}
            </Typography>
          )}

          <Button type="submit" variant="contained" disabled={isPending}>
            {isPending ? "Registering..." : "Register"}
          </Button>

          <Typography variant="body2" textAlign="center">
            Already a member? <Link to="/login">Log in</Link>
          </Typography>
        </Stack>
      </form>
    </Paper>
  );
}
