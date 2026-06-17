import dotenv from "dotenv";
import { resolve } from "path";
dotenv.config({ path: resolve("./config/.env") });

export const PORT = process.env.PORT || 3000;
export const DBURL = process.env.DBURL;
export const JWT_SECRET = process.env.JWT_SECRET_KEY;
export const JWT_USER_ACCESS_SECRET_KEY =
  process.env.JWT_USER_ACCESS_SECRET_KEY;
export const JWT_USER_REFRESH_SECRET_KEY =
  process.env.JWT_USER_REFRESH_SECRET_KEY;
export const JWT_ADMIN_ACCESS_SECRET_KEY =
  process.env.JWT_ADMIN_ACCESS_SECRET_KEY;
export const JWT_ADMIN_REFRESH_SECRET_KEY =
  process.env.JWT_ADMIN_REFRESH_SECRET_KEY;

export const ACCESS_EXPIRATION_TIME = process.env.ACCESS_EXPIRATION_TIME;
export const REFRESH_EXPIRATION_TIME = process.env.REFRESH_EXPIRATION_TIME;
