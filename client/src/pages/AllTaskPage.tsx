import { Box, Typography, CircularProgress } from "@mui/material";
import TaskCard from "../components/TaskCard";
import { useQuery } from "@tanstack/react-query";
import { getAllTasks } from "../API/taskApis";

export default function TasksPage() {
  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: getAllTasks,
  });

  const activeTasks = tasks.filter(
    (task: any) => !task.isCompleted && !task.isDeleted
  );

  if (isLoading) {
    return (
      <Box textAlign="center" pt={10}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box textAlign="center" pt={10}>
        <Typography color="error">Failed to load tasks.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ textAlign: "center", fontSize: "2rem" }}>
        Your Tasks
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          width: "450px",
          m: 4,
          p: 2,
        }}
      >
        {activeTasks.length === 0 ? (
          <Typography>No active tasks yet. 📝</Typography>
        ) : (
          activeTasks.map((task: any) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              description={task.description}
              isCompleted={task.isCompleted}
              isDeleted={task.isDeleted}
            />
          ))
        )}
      </Box>
    </Box>
  );
}
