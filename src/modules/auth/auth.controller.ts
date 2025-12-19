import { Request, Response } from "express";
import * as authService from "./auth.service";

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;
    const user = await authService.registerStudent(name, email, password);
    res.status(201).json(user);
  } catch (err: any) {
    res.status(401).json({ message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const token = await authService.loginUser(email, password);
    res.json(token);
  } catch (err: any) {
    res.status(401).json({ message: err.message });
  }
};
