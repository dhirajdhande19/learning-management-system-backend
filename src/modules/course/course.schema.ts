import { z } from "zod";

export const createCourseSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(5),
});

export const assignCourseSchema = z.object({
  studentId: z.number(),
});
