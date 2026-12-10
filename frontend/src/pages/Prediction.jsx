
import { useState } from "react";
import ImageUpload from "../components/ImageUpload";
import PredictionResult from "../components/PredictionResult";
import { predictPlantDisease } from "../services/api";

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
        throw new Error(data.message || "Prediction was unsuccessful.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="prediction-page">
      <section className="prediction-heading">
        <p className="tagline">AI POWERED AGRICULTURE</p>
        <h1>Plant Disease Detection</h1>
        <p>
          Upload a clear plant leaf image and let our AI model
          analyze it for possible diseases.
        </p>
      </section>

      <ImageUpload
        onPredict={handlePrediction}
        loading={loading}
      />

      {error && (
        <div className="api-error">
          <strong>Prediction Error</strong>
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <p className="loading-message">
          Please wait. Our AI model is analyzing your image...
        </p>
      )}

      <PredictionResult result={result} />
    </main>
  );
}

export default Prediction;
