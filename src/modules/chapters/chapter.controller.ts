import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import { addChapter } from "./chapter.service";

export const addChapterHandler = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, image_url, video_url, sequence_order } =
      req.body;
    const courseId = Number(req.params.courseId);

    const chapter = await addChapter(
      courseId,
      title,
      description,
      image_url,
      video_url,
      sequence_order
    );

    res.status(201).json(chapter);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
