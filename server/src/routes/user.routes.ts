import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  getUserProfile,
  updateProfileInfo,
  uploadAvatar,
} from "../controllers/user.controllers";

const router = Router();

router.use(authMiddleware);
router.get("/profile", getUserProfile);
router.put("/update-profile", updateProfileInfo);
router.patch("/avatar", uploadAvatar);

export default router;
