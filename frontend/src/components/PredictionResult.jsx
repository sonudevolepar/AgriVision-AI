import { getTreatmentInfo } from "../data/treatmentData";

function PredictionResult({ result }) {
  if (!result) return null;

  const diseaseName = result.predicted_disease
    .replaceAll("___", " - ")
    .replaceAll("_", " ");

  const treatmentInfo = getTreatmentInfo(result.predicted_disease);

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
        These are general care suggestions. Confirm the disease with a
        local agriculture expert before using any chemical treatment.
      </p>
    </section>
  );
}

export default PredictionResult;
