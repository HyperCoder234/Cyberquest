
const errorHandler = (err, req, res, next) => {
  console.error("CyberQuest API Error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || err.status || 500;

  const response = {
    success: false,
    message:
      statusCode >= 500
        ? "Internal server error."
        : err.message || "Something went wrong.",
  };

  if (process.env.NODE_ENV === "development" && statusCode >= 500) {
    response.error = err.message;
  }

  return res.status(statusCode).json(response);
};

export default errorHandler;
