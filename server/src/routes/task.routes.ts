import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  createTask,
  getAllTasks,
  getTrashTasks,
  getTaskById,
  updateTask,
  deleteTask,
  restoreTask,
  getCompletedTasks,
  markTaskAsComplete,
  markTaskAsIncomplete,
} from "../controllers/Task.controller";

const router = Router();

router.use(authMiddleware);

router.post("/", createTask);

// Get tasks
router.get("/", getAllTasks);
router.get("/trash", getTrashTasks);
router.get("/completed", getCompletedTasks);
router.get("/:id", getTaskById);

// Update a task
router.patch("/:id", updateTask);

// Soft delete a task
router.patch("/:id/delete", deleteTask);

// Restore a deleted task
router.patch("/:id/restore", restoreTask);

// Mark complete/incomplete
router.patch("/complete/:id", markTaskAsComplete);
router.patch("/incomplete/:id", markTaskAsIncomplete);

export default router;
