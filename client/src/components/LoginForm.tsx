import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Link,
  CircularProgress,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStores";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { Login } from "../API/authApi";

export function LoginForm() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [userNameOrEmail, setUserNameOrEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: Login,
    onSuccess: ({user, token }) => {
      login(user,token);
      toast.success("Logged in successfully!");
      navigate("/");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.error || "Login failed");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ userNameOrEmail, password });
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="90vh">
      <Paper elevation={4} sx={{ padding: 4, width: 350 }}>
        <Typography variant="h5" mb={3} textAlign="center">
          Login to your account
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Username or Email"
            type="text"
            fullWidth
            margin="normal"
            value={userNameOrEmail}
            onChange={(e) => setUserNameOrEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            disabled={isPending}
          >
            {isPending ? <CircularProgress size={24} color="inherit" /> : "Login"}
          </Button>

          <Typography textAlign="center" mt={2}>
            Don’t have an account?{" "}
            <Link href="/register" underline="hover">
              Register
            </Link>
          </Typography>
        </form>
      </Paper>
    </Box>
  );
}
