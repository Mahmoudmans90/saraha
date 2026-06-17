export const AppError = (
  statusCode = 500,
  message = undefined,
  data = undefined,
) => {
  const error = new Error(message || "Error");
  error.statusCode = statusCode;
  error.data = data;
  throw error;
};

export const NotFoundError = (message = undefined, data = undefined) => {
  throw AppError(404, message || "Not Found", data);
};
export const BadRequestError = (message = undefined, data = undefined) => {
  throw AppError(400, message || "Bad Request", data);
};
export const ConflictError = (message = undefined, data = undefined) => {
  throw AppError(409, message || "Conflict", data);
};
export const UnauthorizedError = (message = undefined, data = undefined) => {
  throw AppError(401, message || "Unauthorized", data);
};
export const ForbiddenError = (message = undefined, data = undefined) => {
  throw AppError(403, message || "Forbidden", data);
};

export const GlobalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const data = err.data || undefined;
  return res.status(statusCode).json({
    message,
    data,
    stack: err.stack || undefined,
  });
};
