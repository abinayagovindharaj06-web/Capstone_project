// Error middleware
let errMiddleware = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};

app.use(errMiddleware);