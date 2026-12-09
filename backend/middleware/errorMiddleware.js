
const errorMiddleware = (err, req, res, next) => {
    console.error("Backend Error:", err.message);
//   let commit
    let statusCode = err.status || err.statusCode || 500;
// hgfhgfhytf
    if (err instanceof require("multer").MulterError) {
        statusCode = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    }
    //  ghfhgghh
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};
// iuiuguig
module.exports = errorMiddleware;
