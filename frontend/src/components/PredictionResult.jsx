import { getTreatmentInfo } from "../data/treatmentData";

function PredictionResult({ result }) {
  if (!result) return null;

  const diseaseName = result.predicted_disease
    .replaceAll("___", " - ")
    .replaceAll("_", " ");

  const treatmentInfo = getTreatmentInfo(result.predicted_disease);

  const confidence = Math.min(
    100,
    Math.max(0, Number(result.confidence) || 0)
  );

  let confidenceStatus = "Low Confidence";
  let confidenceMessage =
    "Prediction uncertain ho sakti hai. Clear leaf image upload karein aur agriculture expert se verify karein.";
  let confidenceColor = "#dc2626";

  if (confidence >= 80) {
    confidenceStatus = "High Confidence";
    confidenceMessage =
      "AI ko is prediction par relatively high confidence hai. Phir bhi expert verification recommended hai.";
    confidenceColor = "#16a34a";
  } else if (confidence >= 60) {
    confidenceStatus = "Moderate Confidence";
    confidenceMessage =
      "Prediction ko carefully verify karein. Better lighting mein leaf image dobara scan kar sakte hain.";
    confidenceColor = "#d97706";
  }

  return (
    <section className="result-card">
      <div className="result-icon">🌿</div>

      <h2>Prediction Result</h2>

      <p className="result-label">Detected Plant Disease</p>

      <h3 className="disease-name">{diseaseName}</h3>

      <div className="confidence-box">
        <span>Model Confidence Score</span>
        <strong>{confidence.toFixed(2)}%</strong>
      </div>

      <div className="confidence-track">
        <div
          className="confidence-fill"
          style={{
            width: `${confidence}%`,
            backgroundColor: confidenceColor
          }}
        />
      </div>

      <div
        className="confidence-warning"
        style={{
          borderLeft: `4px solid ${confidenceColor}`,
          padding: "14px",
          marginTop: "15px",
          borderRadius: "8px",
          backgroundColor: `${confidenceColor}12`
        }}
      >
        <h3 style={{ color: confidenceColor }}>
          {confidenceStatus}
        </h3>
        <p>{confidenceMessage}</p>
      </div>

      <p className="device-info">
        Prediction device: {result.device}
      </p>

      <div className="treatment-section">
        <h2>🌱 Disease Information & Care</h2>

        <div className="treatment-card">
          <h3>🔍 Symptoms</h3>
          <p>{treatmentInfo.symptoms}</p>
        </div>

        <div className="treatment-card">
          <h3>💊 Treatment Suggestions</h3>
          <ul>
            {treatmentInfo.treatment.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="treatment-card">
          <h3>🛡️ Prevention Tips</h3>
          <ul>
            {treatmentInfo.prevention.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="expert-note">
        {result.message || "Expert verification is recommended."}
      </p>

      <p className="disclaimer">
        AI predictions are preliminary. Confirm the disease with a
        local agriculture expert before using any chemical treatment.
      </p>
    </section>
  );
}

export default PredictionResult;
