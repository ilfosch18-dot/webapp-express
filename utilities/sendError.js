function sendError(res, status, message) {
  res.status(status).json({
    error: message,
  });
}

export default sendError;
