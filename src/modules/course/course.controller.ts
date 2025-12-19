import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import {
  createCourse,
  assignCourseToStudent,
  getAssignedCourses,
} from "./course.service";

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

export const assignCourseHandler = async (req: AuthRequest, res: Response) => {
  try {
    const courseId = Number(req.params.courseId);
    const { studentId } = req.body;

    await assignCourseToStudent(courseId, studentId);
    res.json({ message: "Course assigned" });
  } catch (err: any) {
    if (err.code === "23505") {
      return res
        .status(409)
        .json({ message: "Course already assigned to this student" });
    }

    res.status(500).json({ message: "Internal server error" });
  }
};

export const getMyCoursesHandler = async (req: AuthRequest, res: Response) => {
  try {
    const courses = await getAssignedCourses(req.user!.userId);
    res.json(courses);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
