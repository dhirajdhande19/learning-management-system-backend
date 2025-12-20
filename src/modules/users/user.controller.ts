import { Request, Response } from "express";
import { getAllUsers, approveMentorById } from "./user.service";

export const getUsersHandler = async (_req: Request, res: Response) => {
  const users = await getAllUsers();
  res.json(users);
};

export const approveMentorHandler = async (req: Request, res: Response) => {
  const userId = Number(req.params.id);
  const user = await approveMentorById(userId);

  if (!user) {
    return res.status(404).json({ message: "Mentor not found" });
  }

  res.json(user);
};
