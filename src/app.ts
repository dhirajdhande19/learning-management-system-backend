import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: true, limit: "50kb" }));

// import routes
import authRoutes from "./modules/auth/auth.routes";

app.use("/api/auth", authRoutes);

export default app;
