import jwt from "jsonwebtoken";
import { RoleEnum } from "../enums/user.enum.js";
import {
  ACCESS_EXPIRATION_TIME,
  JWT_ADMIN_ACCESS_SECRET_KEY,
  JWT_ADMIN_REFRESH_SECRET_KEY,
  JWT_USER_ACCESS_SECRET_KEY,
  JWT_USER_REFRESH_SECRET_KEY,
  REFRESH_EXPIRATION_TIME,
} from "../../../config/config.service.js";
import { BadRequestError } from "../response/error.response.js";

export const CreateTokens = (user) => {
  const role = user.role || RoleEnum.USER;
  let refreshToken = undefined;
  let accessToken = undefined;
  switch (role) {
    case RoleEnum.ADMIN:
      refreshToken = jwt.sign(
        { id: user._id, email: user.email, fullName: user.fullName },
        JWT_ADMIN_REFRESH_SECRET_KEY,
        {
          expiresIn: REFRESH_EXPIRATION_TIME,
        },
      );
      accessToken = jwt.sign(
        { id: user._id, email: user.email, fullName: user.fullName },
        JWT_ADMIN_ACCESS_SECRET_KEY,
        {
          expiresIn: ACCESS_EXPIRATION_TIME,
        },
      );
      break;
    case RoleEnum.USER:
      refreshToken = jwt.sign(
        { id: user._id, email: user.email, fullName: user.fullName },
        JWT_USER_REFRESH_SECRET_KEY,
        {
          expiresIn: REFRESH_EXPIRATION_TIME,
        },
      );
      accessToken = jwt.sign(
        { id: user._id, email: user.email, fullName: user.fullName },
        JWT_USER_ACCESS_SECRET_KEY,
        {
          expiresIn: ACCESS_EXPIRATION_TIME,
        },
      );
      break;
  }
  return { accessToken, refreshToken };
};

export const verifyToken = (token) => {
  const [bearer, jwtToken] = token.split(" ");
  if (!bearer || !jwtToken) {
    throw BadRequestError("Invalid token format");
  }
  let payload;
  if (bearer.toLowerCase() === "user") {
    payload = jwt.verify(jwtToken, JWT_USER_ACCESS_SECRET_KEY);
  }
  if (bearer.toLowerCase() === "admin") {
    payload = jwt.verify(jwtToken, JWT_ADMIN_ACCESS_SECRET_KEY);
  }
  return payload;
};

export const verifyRefreshToken = (token) => {
  const [bearer, jwtToken] = token.split(" ");
  if (!bearer || !jwtToken) {
    throw BadRequestError("Invalid token format");
  }
  let payload;
  if (bearer.toLowerCase() === "user") {
    payload = jwt.verify(jwtToken, JWT_USER_REFRESH_SECRET_KEY);
  }
  if (bearer.toLowerCase() === "admin") {
    payload = jwt.verify(jwtToken, JWT_ADMIN_REFRESH_SECRET_KEY);
  }
  return payload;
};
