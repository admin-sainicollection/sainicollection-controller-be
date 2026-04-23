import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT | 1500;
export const BASE_URL_SERVER = process.env.BASE_URL_SERVER;
export const MONGODB_URL = process.env.MONGODB_URL;