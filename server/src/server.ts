import express, { type Request, type Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import AuthRoutes from "./routes/auth.routes";
import UserRoutes from "./routes/user.routes";
import TaskRoutes from "./routes/task.routes";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.send("My app is running");
});

app.use("/api/auth", AuthRoutes);
app.use("/api/users", UserRoutes);
app.use("/api/tasks", TaskRoutes);

const port = process.env.PORT || 3300;
app.listen(port, () => {
  console.log(`Running on port ${port}`);
});
