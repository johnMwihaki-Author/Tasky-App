import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middlewares/auth.middleware";

// Create task
export async function createTask(req: AuthRequest, res: Response) {
  const { title, description } = req.body;
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized: No user ID found" });
  }

  try {
    const newTask = await prisma.task.create({
      data: { title, description, userId },
      include: {
        users: {
          select: { firstName: true, lastName: true },
        },
      },
    });

    res.status(201).json(newTask);
  } catch (err) {
    console.error("Failed to create task:", err);
    res.status(500).json({ message: "Server error while creating task" });
  }
}

// Get all active tasks
export async function getAllTasks(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  try {
    const tasks = await prisma.task.findMany({
      where: { userId, isDeleted: false, isComplete: false },
      include: { users: { select: { firstName: true, lastName: true } } },
    });

    res.status(200).json(tasks);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ message: "Server error while fetching tasks" });
  }
}

// Get all trash tasks
export async function getTrashTasks(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  try {
    const tasks = await prisma.task.findMany({
      where: { userId, isDeleted: true },
      include: { users: { select: { firstName: true, lastName: true } } },
    });

    res.status(200).json( tasks );
  } catch (err) {
    console.error("Error fetching trash tasks:", err);
    res.status(500).json({ message: "Server error while fetching trash" });
  }
}

// Get single task
export async function getTaskById(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const userId = req.user?.id;

  try {
    const task = await prisma.task.findUnique({
      where: { id },
      include: { users: { select: { firstName: true, lastName: true } } },
    });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }

    res.status(200).json( task );
  } catch (err) {
    console.error("Error fetching task:", err);
    res.status(500).json({ message: "Server error while fetching task" });
  }
}

// Update task
export async function updateTask(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const { title, description} = req.body;
  const userId = req.user?.id;

  try {
    const task = await prisma.task.findUnique({ where: { id } });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        title,
        description,
      },
    });

    res.status(200).json(updatedTask);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ message: "Server error while updating task" });
  }
}

// Soft delete task
export async function deleteTask(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const userId = req.user?.id;

  try {
    const task = await prisma.task.findUnique({ where: { id } });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }

    await prisma.task.update({ where: { id }, data: { isDeleted: true } });

    res.status(200).json({ message: "Task moved to trash" });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ message: "Server error while deleting task" });
  }
}

// Restore task
export async function restoreTask(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const userId = req.user?.id;

  try {
    const task = await prisma.task.findUnique({ where: { id } });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }

    await prisma.task.update({ where: { id }, data: { isDeleted: false } });

    res.status(200).json({ message: "Task restored successfully" });
  } catch (err) {
    console.error("Error restoring task:", err);
    res.status(500).json({ message: "Server error while restoring task" });
  }
}

// Get completed tasks
export async function getCompletedTasks(req: AuthRequest, res: Response) {
  const userId = req.user?.id;

  try {
    const tasks = await prisma.task.findMany({
      where: { userId, isDeleted: false, isComplete: true },
    });

    res.status(200).json(tasks );
  } catch (err) {
    console.error("Error fetching completed tasks:", err);
    res.status(500).json({ message: "Server error while fetching completed tasks" });
  }
}

// Mark task as complete
export async function markTaskAsComplete(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const userId = req.user?.id;

  try {
    const task = await prisma.task.findUnique({ where: { id } });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }

    await prisma.task.update({ where: { id }, data: { isComplete: true } });

    res.status(200).json({ message: "Task marked as completed" });
  } catch (err) {
    console.error("Error marking task complete:", err);
    res.status(500).json({ message: "Server error while marking task complete" });
  }
}

// Mark task as incomplete
export async function markTaskAsIncomplete(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const userId = req.user?.id;

  try {
    const task = await prisma.task.findUnique({ where: { id } });

    if (!task || task.userId !== userId) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }

    await prisma.task.update({ where: { id }, data: { isComplete: false } });

    res.status(200).json({ message: "Task marked as incomplete" });
  } catch (err) {
    console.error("Error marking task incomplete:", err);
    res.status(500).json({ message: "Server error while marking task incomplete" });
  }
}
