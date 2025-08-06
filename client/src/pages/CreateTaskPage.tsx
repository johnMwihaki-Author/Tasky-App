import { Box, Typography } from "@mui/material";
import TaskForm from "../components/TaskForm";

export default function CreateTaskPage() {
  return (
    <Box
      minHeight="100vh"
      bgcolor="#f5f5f5"
      display="flex"
      flexDirection="column"
      alignItems="center"
      pt={8}
      px={2}
    >
      <Typography variant="h4" color="primary" mb={3}>
        Add a New Task 
      </Typography>
      <TaskForm />
    </Box>
  );
}
