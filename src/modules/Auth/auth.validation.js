import Joi from "joi";
import { GenderEnum } from "../../utils/enums/user.enum.js";

export const SignUpSchema = {
  body: Joi.object({
    firstName: Joi.string().min(2).max(20).required(),
    lastName: Joi.string().min(2).max(20).required(),

    email: Joi.string()
      .email({
        minDomainSegments: 1,
        tlds: { allow: ["com", "net"] },
        maxDomainSegments: 3,
      })
      .required(),
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.string().valid(Joi.ref("password")).required(),
    age: Joi.number().integer().min(10).max(100),
    gender: Joi.number().valid(...Object.values(GenderEnum)),
  }),
};

export const loginSchema = {
  body: Joi.object({
    email: Joi.string()
      .email({
        minDomainSegments: 1,
        tlds: { allow: ["com", "net"] },
        maxDomainSegments: 3,
      })
      .required(),
    password: Joi.string().min(6).required(),
  }),
};
