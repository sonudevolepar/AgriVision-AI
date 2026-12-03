
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const predictionRoutes = require("./routes/predictionRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"]
}));

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "AgriVision AI Backend is running!"
    });
});

// Prediction routes
app.use("/api/prediction", predictionRoutes);

// Error middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
// listing
app.listen(PORT, () => {
    console.log(`AgriVision Backend running on port ${PORT}`);
});
