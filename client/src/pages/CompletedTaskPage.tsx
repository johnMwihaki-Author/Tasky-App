import { Box, Typography, CircularProgress } from "@mui/material";
import TaskCard from "../components/TaskCard";
import { useQuery } from "@tanstack/react-query";
import { getCompletedTasks } from "../API/taskApis"; // ✅ import correct API

export default function CompletedTasksPage() {
  const {
    data: completedTasks,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["completedTasks"], // ✅ unique key for completed tasks
    queryFn: getCompletedTasks, // ✅ fetch completed tasks directly
  });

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
        <Typography color="error">Failed to load completed tasks.</Typography>
      </Box>
    );
  }

  return (
    <>
      <Typography
        variant="h4"
        sx={{ m: 4, textAlign: "center", fontSize: "2rem", fontWeight: "bold" }}
      >
        Completed Tasks
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          p: 2,
          m: "auto",
          maxWidth: { sx: "100%", md: "600px" },
        }}
      >
        {completedTasks?.length === 0 ? (
          <Typography>No completed tasks yet.</Typography>
        ) : (
          completedTasks?.map((task: any) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              description={task.description}
              isCompleted={task.isComplete}
              isDeleted={task.isDeleted}
            />
          ))
        )}
      </Box>
    </>
  );
}
