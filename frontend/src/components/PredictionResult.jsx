
function PredictionResult({ result }) {
  if (!result) return null;

  const diseaseName = result.predicted_disease
    .replaceAll("___", " - ")
    .replaceAll("_", " ");

  return (
    <section className="result-card">
      <div className="result-icon">🌿</div>

      <h2>Prediction Result</h2>

      <p className="result-label">Detected Plant Disease</p>

      <h3 className="disease-name">{diseaseName}</h3>

      <div className="confidence-box">
        <span>Model Confidence Score</span>
        <strong>{result.confidence}%</strong>
      </div>

      <div className="confidence-track">
        <div
          className="confidence-fill"
          style={{
            width: `${Math.min(100, Math.max(0, result.confidence))}%`
          }}
        />
      </div>

      <p className="device-info">
        Prediction device: {result.device}
      </p>

      <p className="expert-note">
        {result.message || "Expert verification is recommended."}
      </p>

      <p className="disclaimer">
        AI prediction is an initial screening result, not a confirmed
        diagnosis. Please verify the result with an agriculture expert.
      </p>
    </section>
  );
}

export default PredictionResult;
