import express from "express";
import cors from "cors";

// import routes
import authRoutes from "./modules/auth/auth.routes";
import courseRoutes from "./modules/course/course.routes";
import chapterRoutes from "./modules/chapters/chapter.routes";
import progressRoutes from "./modules/progress/progress.routes";
import certificateRoutes from "./modules/certificates/certificate.routes";
import userRoutes from "./modules/users/user.routes";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://learnova-frontend-lms.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: true, limit: "50kb" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/courses", chapterRoutes);

export default app;
