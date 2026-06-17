import { BadRequestError } from "../utils/response/error.response.js";
import { verifyToken } from "../utils/Token/token.js";

export const authMiddleware = (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization) {
    throw BadRequestError("Authorization header is missing");
  }
  const palyload = verifyToken(authorization);
  if (!palyload) {
    throw BadRequestError("Invalid token");
  }
  req.user = palyload;
  next();
};
