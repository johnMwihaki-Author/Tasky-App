import { Box, Typography, CircularProgress } from "@mui/material";
import TaskForm from "../components/TaskForm";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getTaskById } from "../API/taskApis";

export default function EditTaskPage() {
  const { id } = useParams<{ id: string }>();

  const {
    data: task,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["task", id],
    queryFn: () => getTaskById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !task) {
    return (
      <Box textAlign="center" pt={10}>
        <Typography variant="h6" color="error">
          Task not found or failed to load.
        </Typography>
      </Box>
    );
  }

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
        Edit Task
      </Typography>

      <TaskForm
        defaultValues={{
          title: task.title,
          description: task.description,
        }}
        isEdit
        taskId={task.id}
      />
    </Box>
  );
}
