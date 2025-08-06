import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Container,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStores";

export default function Header() {
  const { user, isLogin, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(90deg, #6A1B9A, #F50057, #FF6F00)",
        boxShadow: 3,
        zIndex: 1100,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#fff" }}>
            Task<span style={{ color: "#FFD700" }}>Y</span>
          </Typography>

          {isLogin ? (
            <Box display="flex" alignItems="center" gap={2}>
              <Button color="inherit" onClick={() => navigate("/tasks/new")}>
                New Task
              </Button>
              <Button color="inherit" onClick={() => navigate("/tasks")}>
                All Tasks
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate("/tasks/completed")}
              >
                Completed
              </Button>
              <Typography sx={{ color: "white" }}>
                Welcome, {user?.firstName}
              </Typography>
              <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
                <Avatar src={user?.avatarUrl}>
                  {!user?.avatarUrl &&
                    `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem
                  onClick={() => {
                    handleMenuClose();
                    navigate("/update-profile");
                  }}
                >
                  Profile
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    handleMenuClose();
                    navigate("/tasks/trash");
                  }}
                >
                  Trash
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </Box>
          ) : (
            <Box display="flex" gap={1}>
               <Button color="inherit" onClick={() => navigate("/")}>
                Home
              </Button>
              <Button color="inherit" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate("/register")}>
                Register
              </Button>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
