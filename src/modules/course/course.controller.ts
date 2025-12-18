import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import { createCourse } from "./course.service";

export const createCourseHandler = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description } = req.body;
    const mentorId = req.user!.userId;

    const course = await createCourse(title, description, mentorId);
    res.status(201).json(course);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
