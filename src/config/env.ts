import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 2000;
export const DB_PASSWORD = process.env.DB_PASSWORD;
export const JWT_SECRET = process.env.JWT_SECRET as string;
