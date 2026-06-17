import { BadRequestError } from "../utils/response/error.response.js";

export const validation = (schema) => (req, res, next) => {
  const validationErrors = [];
  for (const key of Object.keys(schema)) {
    console.log(key);

    const validatedValue = schema[key].validate(req[key], {
      abortEarly: false,
    });
    if (validatedValue.error) {
      validationErrors.push({ [key]: validatedValue.error.details });
    }
  }
  if (validationErrors.length > 0) {
    throw BadRequestError("Validation failed", validationErrors);
  }
  next();
};
