import ImageUpload from "../components/ImageUpload";
import PredictionResult from "../components/PredictionResult";
import { predictPlantDisease } from "../services/api";
import { useState } from "react";
import "./Prediction.css";

function Prediction() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handlePrediction = async (imageFile) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await predictPlantDisease(imageFile);

      if (!data.success) {
        throw new Error(
          data.message || "Please upload a clear plant leaf image."
        );
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="agri-prediction">
      <div className="prediction-bg-glow"></div>

      <section className="prediction-heading">
        <span className="prediction-eyebrow">
          🌱 AI POWERED SMART AGRICULTURE
        </span>

        <h1>
          Plant Disease <span>Detection</span>
        </h1>

        <p>
          Protect your crops with intelligent plant disease screening.
          Upload a clear leaf image and let AgriVision AI analyze it.
        </p>
      </section>

      <section className="prediction-dashboard">

        <div className="prediction-left">
          <ImageUpload
            onPredict={handlePrediction}
            loading={loading}
          />
        </div>

        <div className="prediction-right">

          <article className="info-panel">
            <h2>
              <span className="panel-icon">ⓘ</span>
              How It Works
            </h2>

            <p>
              Our AI-powered plant disease detection system uses
              computer vision to screen leaf images and identify
              possible plant diseases.
            </p>

            <div className="steps-box">
              <h3>Simple 3-step process:</h3>

              <ol>
                <li>Upload or capture a clear plant leaf image.</li>
                <li>AI checks the image and analyzes disease patterns.</li>
                <li>View the prediction and confidence score.</li>
              </ol>
            </div>

            <p className="panel-tip">
              For best results, take close-up images of affected
              leaves in good lighting conditions.
            </p>
          </article>

          <article className="info-panel model-panel">
            <h2>
              <span className="panel-icon">◉</span>
              Model Overview
            </h2>

            <p>
              AgriVision AI uses a two-stage image screening process.
            </p>

            <div className="model-stat">
              <div>
                <strong>01</strong>
                <span>Leaf Screening</span>
              </div>
              <span className="stat-status">Binary Model</span>
            </div>

            <div className="model-stat">
              <div>
                <strong>38</strong>
                <span>Prediction Classes</span>
              </div>
              <span className="stat-status">Disease Model</span>
            </div>

            <div className="model-stat">
              <div>
                <strong>10 MB</strong>
                <span>Maximum Image Size</span>
              </div>
              <span className="stat-status">Upload Limit</span>
            </div>
          </article>

        </div>
      </section>

      {loading && (
        <div className="prediction-status">
          <span className="loading-spinner"></span>
          AI is analyzing your image. Please wait...
        </div>
      )}

      {error && (
        <div className="prediction-error">
          <h3>⚠ Prediction Error</h3>
          <p>{error}</p>
        </div>
      )}

      <PredictionResult result={result} />

      <footer className="prediction-footer">
        <p>
          🌿 AgriVision AI — Smart Farming, Better Future
        </p>
        <small>
          AI predictions are preliminary and should be verified
          with an agriculture expert.
        </small>
      </footer>
    </main>
  );
}

export default Prediction;
