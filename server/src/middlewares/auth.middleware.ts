import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: { id: string };
}

export function generateToken(userId: string) {
  const JWT_TOKEN = process.env.JWT_SECRET;
  if (!JWT_TOKEN) {
    throw new Error("JWT_SECRET is not set in environment variables");
  }
  return jwt.sign({ userId }, JWT_TOKEN, { expiresIn: "1d" });
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const JWT_TOKEN = process.env.JWT_SECRET;
  if (!JWT_TOKEN) {
    throw new Error("JWT_SECRET is not set in environment variables");
  }

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_TOKEN) as { userId: string };
    req.user = { id: decoded.userId };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
