import { Box, Typography, CircularProgress, Alert } from "@mui/material";
import TaskCard from "../components/TaskCard";
import { useQuery } from "@tanstack/react-query";
import { getTrashTasks } from "../API/taskApis";

export default function TrashPage() {
  const {
    data: trashedTasks,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["trash"],
    queryFn: getTrashTasks,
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
        <Typography color="error">Failed to load trashed tasks.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4"  sx={{ m: 4, textAlign: "center", fontSize: "2rem", fontWeight: "bold" }}>
        Trash 🗑️
      </Typography>
       <Alert severity="info" sx={{ m: 4, textAlign: "center"}} >
          Items in trash will be permanently deleted after 30 days.
        </Alert>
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
       

        {trashedTasks.length === 0 ? (
          <Typography>No tasks in trash.</Typography>
        ) : (
          trashedTasks.map((task: any) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              description={task.description}
              isCompleted={task.isCompleted}
              isDeleted={task.isDeleted}
              showRestore
              showMarkComplete={false}
            />
          ))
        )}
      </Box>
    </Box>
  );
}
