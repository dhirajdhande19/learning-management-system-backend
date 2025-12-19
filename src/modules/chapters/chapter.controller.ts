import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import { addChapter, getChaptersWithProgress } from "./chapter.service";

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

export const getChaptersHandler = async (req: AuthRequest, res: Response) => {
  try {
    const courseId = Number(req.params.courseId);
    const chapters = await getChaptersWithProgress(courseId, req.user!.userId);

    let unlocked = true;

    const response = chapters.map((ch) => {
      const isAccessible = unlocked;
      if (!ch.completed) unlocked = false;

      return {
        ...ch,
        isAccessible,
      };
    });

    res.json(response);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
