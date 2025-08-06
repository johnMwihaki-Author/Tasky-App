import express, {type Request,type Response } from "express";
import { generateToken } from "../middlewares/auth.middleware";
import prisma from "../config/prisma";
import bcrypt from "bcrypt";
import { AuthRequest } from "../middlewares/auth.middleware";

export async function Register(req: Request, res: Response) {
  const { firstName, lastName, userName, email, password } = req.body;

  try {
    const userPresent = await prisma.user.findFirst({
      where: {
        OR: [{ userName }, { email }],
      },
    });

    if (userPresent) {
      return res
        .status(404)
        .json({
          Error: `The user already exist.Try another username or email`,
        });
    }

    const HashPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        userName,
        email,
        password: HashPassword,
      },
    });

    const token = generateToken(user.id);

    res
      .status(201)
      .json({ success: "Successfully created a user", user, token });
  } catch (err) {
    console.error("Error creating user", err);
    res.status(500).json("Error creating user.Check what wrong");
  }
}

export async function Login(req: Request, res: Response) {
  const { userNameOrEmail, password } = req.body;

  try {
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ userName: userNameOrEmail }, { email: userNameOrEmail }],
      },
    });

    if (!user) {
      return res.status(404).json({ error: "User doesn't exist" });
    }

    const passwordCompare = await bcrypt.compare(password, user.password);

    if (!passwordCompare) {
      return res.status(401).json({ error: "Incorrect password. Try again." });
    }

    const token = generateToken(user.id);

    res.status(200).json({ user, token });
  } catch (err) {
    console.error("Failed to logIn", err);
    res.status(500).json({ error: "Failed to login. Something went wrong." });
  }
}

// Update Password
export async function UpdatePassword(req: AuthRequest, res: Response) {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user?.id; 

  if (!userId) {
    return res.status(401).json({ error: "Unauthorized: No user ID found" });
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const matchPassword = await bcrypt.compare(currentPassword, user.password);
    if (!matchPassword) {
      return res.status(403).json({ error: "Incorrect current password" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Error updating password", err);
    res.status(500).json({ error: "Failed to update password" });
  }
}



// Logout

export async function Logout(_req: Request, res: Response) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.status(200).json({ message: "Logged out successfully" });
}
