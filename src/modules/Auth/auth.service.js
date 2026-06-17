import { create, findOne } from "../../DB/db.reposatory.js";
import User from "../../DB/Models/User.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
} from "../../utils/response/error.response.js";
import successResponse from "../../utils/response/success.resonse.js";
import { JWT_SECRET } from "../../../config/config.service.js";
import { CreateTokens, verifyRefreshToken } from "../../utils/Token/token.js";

export const signup = async (req, res) => {
  const { firstName, email, password, lastName, age, gender } = req.body;
  const userExists = await findOne({
    model: User,
    filter: { email },
  });
  if (userExists) {
    throw ConflictError("Email already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await create({
    model: User,
    data: {
      firstName,
      email,
      password: hashedPassword,
      lastName,
      age,
      gender,
    },
  });
  return successResponse({
    res,
    message: "Signup successful",
    statusCode: 201,
    data: user,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await findOne({ model: User, filter: { email } });
  const isPasswordValid = await bcrypt.compare(password, user?.password);
  if (!user || !isPasswordValid) {
    throw NotFoundError("Invalid email or password");
  }
  const tokens = CreateTokens(user);
  return successResponse({
    res,
    message: "Login successful",
    data: tokens,
  });
};

export const refreshToken = async (req, res) => {
  const { authorization } = req.headers;
  if (!authorization) {
    throw BadRequestError("Authorization header is missing");
  }
  const payload = verifyRefreshToken(authorization);
  const user = await findOne({ model: User, filter: { _id: payload.id } });
  const tokens = CreateTokens(user);
  return successResponse({
    res,
    message: "Token refreshed successfully",
    data: tokens,
  });
};
