import { Router } from "express";
import { Login, Register, UpdatePassword } from "../controllers/auth.controllers";
import { authMiddleware } from "../middlewares/auth.middleware";
const routes=Router()

routes.post("/register",Register);
routes.post("/login",Login);
routes.patch("/updatePassword",authMiddleware,UpdatePassword)

export default routes;