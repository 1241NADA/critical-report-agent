const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message)

  const status = err.status || err.statusCode || 500
  const message = err.message || "Internal Server Error"

  res.status(status).json({
    success: false,
    error: {
      status,
      message,
      timestamp: new Date().toISOString(),
    },
  })
}

module.exports = errorHandler
