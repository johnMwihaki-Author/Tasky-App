import {
  Avatar,
  Box,
  Container,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { useAuthStore } from "../stores/authStores";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadProfilePicture } from "../API/userApis";
import { toast } from "react-hot-toast";
import UpdateProfileForm from "../components/updateProfile";
import UpdatePasswordForm from "../components/UpdatePassword";

export default function ProfilePage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const initials = `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`;

  const mutation = useMutation({
    mutationFn: (avatarUrl: string) => uploadProfilePicture(avatarUrl),
    onSuccess: () => {
      toast.success("Profile picture updated!");
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: () => toast.error("Failed to upload picture"),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setPreviewUrl(base64String);
      mutation.mutate(base64String);
    };
    reader.readAsDataURL(file);
  };

  return (
    <Container sx={{ py: 6 }}>
      <Box display="flex" flexDirection="column" alignItems="center" mb={6}>
        <Avatar
          src={previewUrl || user?.avatarUrl || ""}
          sx={{
            width: 120,
            height: 120,
            fontSize: 40,
            bgcolor: "primary.main",
          }}
        >
          {!user?.avatarUrl && initials}
        </Avatar>
        <Tooltip title="Change Avatar">
          <IconButton
            component="label"
            color="primary"
            sx={{ mt: 2, bgcolor: "background.paper", boxShadow: 1 }}
          >
            <PhotoCamera />
            <input
              hidden
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
          </IconButton>
        </Tooltip>
        <Typography variant="h6" mt={2}>
          {user?.firstName} {user?.lastName}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {user?.email}
        </Typography>
      </Box>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        justifyContent="center"
      >
        <Paper elevation={3} sx={{ p: 4, flex: 1 }}>
          <UpdateProfileForm />
        </Paper>

        <Paper elevation={3} sx={{ p: 4, flex: 1 }}>
          <UpdatePasswordForm />
        </Paper>
      </Stack>
    </Container>
  );
}
