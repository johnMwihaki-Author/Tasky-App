import {
  Card,
  CardContent,
  Typography,
  CardActions,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DoneIcon from "@mui/icons-material/Done";
import ReplayIcon from "@mui/icons-material/Replay";
import RestoreIcon from "@mui/icons-material/Restore";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  deleteTask,
  markTaskAsComplete,
  markTaskAsIncomplete,
  restoreTask,
} from "../API/taskApis";
import { type TaskCardProps } from "../Types/types";
import { toast } from "react-hot-toast";

export default function TaskCard({
  id,
  title,
  description,
  isCompleted,
  isDeleted,
  showRestore = false,
  showMarkComplete = true,
}: TaskCardProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // DELETE mutation
  const deleteMutation = useMutation({
    mutationFn: () => deleteTask(id),
    onSuccess: () => {
      toast.success("Task moved to trash.");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: () => toast.error("Failed to delete task."),
  });

  // COMPLETE/INCOMPLETE mutation
  const completeMutation = useMutation({
    mutationFn: () =>
      isCompleted ? markTaskAsIncomplete(id) : markTaskAsComplete(id),
    onSuccess: () => {
      toast.success(
        isCompleted ? "Marked as incomplete." : "Marked as complete."
      );
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: () => toast.error("Failed to update task status."),
  });

  // RESTORE mutation
  const restoreMutation = useMutation({
    mutationFn: () => restoreTask(id),
    onSuccess: () => {
      toast.success("Task restored.");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: () => toast.error("Failed to restore task."),
  });

  // Handlers
  const handleEdit = () => {
    navigate(`/tasks/edit/${id}`);
  };

  const handleDelete = () => {
    deleteMutation.mutate();
  };

  const handleToggleComplete = () => {
    completeMutation.mutate();
  };

  const handleRestore = () => {
    restoreMutation.mutate();
  };

  return (
    <Card elevation={3} sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>

      <CardActions>
        <Stack direction="row" spacing={1} ml={1}>
          {/* Edit button */}
          {!isDeleted && (
            <Tooltip title="Edit Task">
              <IconButton onClick={handleEdit}>
                <EditIcon />
              </IconButton>
            </Tooltip>
          )}

          {/* Delete button */}
          {!isDeleted && (
            <Tooltip title="Delete Task">
              <IconButton onClick={handleDelete}>
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          )}

          {/* Mark Complete/Incomplete */}
          {showMarkComplete && !isDeleted && (
            <Tooltip
              title={isCompleted ? "Mark as Incomplete" : "Mark as Complete"}
            >
              <IconButton onClick={handleToggleComplete}>
                {isCompleted ? <ReplayIcon /> : <DoneIcon />}
              </IconButton>
            </Tooltip>
          )}

          {/* Restore button for trashed tasks */}
          {showRestore && isDeleted && (
            <Tooltip title="Restore Task">
              <IconButton onClick={handleRestore}>
                <RestoreIcon />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
      </CardActions>
    </Card>
  );
}
