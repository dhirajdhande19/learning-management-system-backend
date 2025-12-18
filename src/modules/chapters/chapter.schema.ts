import { z } from "zod";

export const createChapterSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(5),
  image_url: z.url(),
  video_url: z.url(),
  sequence_order: z.coerce.number().int().positive(),
});
