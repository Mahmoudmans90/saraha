const successResponse = ({
  res,
  statusCode = 200,
  message = "Success",
  data = undefined,
}) => {
  return res.status(statusCode).json({
    message,
    data,
  });
};
export default successResponse;
