import React, { useState, useEffect } from "react";
import {
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask, updateTask } from "../API/taskApis";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type TaskFormProps = {
  defaultValues?: {
    title: string;
    description: string;
  };
  isEdit?: boolean;
  taskId?: string;
};

export default function TaskForm({
  defaultValues,
  isEdit = false,
  taskId,
}: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

 
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  useEffect(() => {
    if (defaultValues) {
      setTitle(defaultValues.title || "");
      setDescription(defaultValues.description || "");
    }
  }, [defaultValues]);

 const mutation = useMutation({
  mutationFn: () => {
    const payload = { title, description };
    return isEdit && taskId
      ? updateTask(taskId, payload)
      : createTask(payload);
  },
  onSuccess: () => {
    toast.success(isEdit ? "Task updated successfully!" : "Task created successfully!");
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
    navigate("/tasks");
  },
  onError: () => {
    toast.error(isEdit ? "Failed to update task." : "Failed to create task.");
  },
});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    
    if (!title.trim() || !description.trim()) {
      toast.error("Title and description are required.");
      return;
    }

    mutation.mutate();
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h5" mb={3}>
        {isEdit ? "Update Task" : "Create a New Task"}
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            label="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            rows={4}
            fullWidth
            required
          />
          <Button
            variant="contained"
            color="primary"
            type="submit"
            disabled={mutation.isPending}
          >
            {mutation.isPending
              ? isEdit
                ? "Updating..."
                : "Creating..."
              : isEdit
              ? "Update Task"
              : "Create Task"}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
