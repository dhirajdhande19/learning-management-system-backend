import { title } from "node:process";
import { z } from "zod";

export const createCourseSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(5),
});
