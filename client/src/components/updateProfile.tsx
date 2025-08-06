// src/components/UpdateProfileForm.tsx

import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getLoggedInUser, updateUserInfo } from "../API/userApis";
import { toast } from "react-hot-toast";

export default function UpdateProfileForm() {
  const queryClient = useQueryClient();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");

  // Fetch user details
  const { data, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getLoggedInUser,
  });

  // Pre-fill form once data is fetched
  useEffect(() => {
    if (data) {
      setFirstName(data.firstName || "");
      setLastName(data.lastName || "");
      setUserName(data.userName || "");
      setEmail(data.email || "");
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: () =>
      updateUserInfo({ firstName, lastName, userName, email }),
    onSuccess: () => {
      toast.success("Profile updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["user"] }); // refetch new data
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message || "Failed to update profile.";
      toast.error(msg);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName || !lastName || !userName || !email) {
      return toast.error("All fields are required.");
    }

    mutation.mutate();
  };

  if (isLoading) {
    return (
      <Stack alignItems="center" mt={6}>
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h6" mb={2}>
        Update Profile
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Updating..." : "Update Profile"}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
