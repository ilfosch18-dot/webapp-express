function errorsHandler(err, req, res, next) {
  // errore 401
  if (err.status === 401) {
    return res.status(401).json({
      error: "Non sei autorizzato ad eseguire questa opezione",
    });
  }
  res.status(500).json({
    error: err.message,
  });
}

export default errorsHandler;
