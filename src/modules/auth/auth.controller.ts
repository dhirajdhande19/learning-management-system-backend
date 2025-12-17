import { Request, Response } from "express";
import * as authService from "./auth.service";

export const RegisterUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const data = req.body;
  if (!data) {
    res.json("Provide data");
    return;
  }
  const newUser = await authService.RegisterUser(data);
  res.status(200).json({
    success: true,
    user: newUser,
  });
};
