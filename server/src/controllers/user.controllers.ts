import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import prisma from "../config/prisma";

export async function getUserProfile(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        userName: true,
        email: true,
        avatarUrl: true,
        createdAt: true,
        LastUpDatedAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json(user);
  } catch (err) {
    console.error("Error fetching user profile:", err);
    res.status(500).json({ message: "Failed to fetch profile." });
  }
}


export async function updateProfileInfo(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const { firstName, lastName, userName, email } = req.body;

    if (!firstName || !lastName || !userName || !email) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if username or email is already taken by another user
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ userName }, { email }],
        NOT: { id: req.user.id },
      },
    });

    if (existingUser) {
      return res.status(400).json({ message: "Username or email already taken." });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        firstName,
        lastName,
        userName,
        email,
        LastUpDatedAt: new Date(),
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        userName: true,
        email: true,
        avatarUrl: true,
      },
    });

    res.status(200).json({ message: "Profile updated successfully.", user: updatedUser });
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ message: "Failed to update profile." });
  }
}

export async function uploadAvatar(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const { avatarUrl } = req.body; 

    if (!avatarUrl || typeof avatarUrl !== "string") {
      return res.status(400).json({ message: "Valid avatar URL is required." });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        avatarUrl,
        LastUpDatedAt: new Date(),
      },
      select: {
        id: true,
        avatarUrl: true,
      },
    });

    res.status(200).json({ message: "Avatar updated successfully.", user: updatedUser });
  } catch (err) {
    console.error("Error uploading avatar:", err);
    res.status(500).json({ message: "Failed to update avatar." });
  }
}
