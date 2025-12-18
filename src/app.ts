import express from "express";
import cors from "cors";

// import routes
import authRoutes from "./modules/auth/auth.routes";
import courseRoutes from "./modules/course/course.routes";

const app = express();

app.use(cors());
app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: true, limit: "50kb" }));

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

export default app;
