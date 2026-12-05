
const axios = require("axios");
const FormData = require("form-data");

const predictDisease = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a plant leaf image."
            });
        }

        const formData = new FormData();

        formData.append("file", req.file.buffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype
        });

        const mlServiceUrl =
            process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";

        const response = await axios.post(
            `${mlServiceUrl}/predict`,
            formData,
            {
                headers: formData.getHeaders(),
                timeout: 60000,
                maxBodyLength: 10 * 1024 * 1024
            }
        );

        return res.status(200).json(response.data);

    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json({
                success: false,
                message: error.response.data.detail ||
                    "ML prediction failed."
            });
        }

        next(error);
    }
};
// dfghrh

module.exports = { predictDisease };
