import { useState } from "react";

function ImageUpload({ onPredict, loading }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    setError("");

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    if (!image) {
      setError("Please select a plant leaf image first.");
      return;
    }

    onPredict(image);
  };

  return (
    <div className="upload-card">
      <h2>Upload Plant Leaf Image</h2>

      <p className="upload-description">
        Select a clear image of a plant leaf to detect possible diseases.
      </p>

      <label className="upload-area">
        {preview ? (
          <img
            src={preview}
            alt="Selected plant leaf preview"
            className="image-preview"
          />
        ) : (
          <div className="upload-placeholder">
            <span className="upload-icon">??</span>
            <h3>Choose a Leaf Image</h3>
            <p>Click here to browse your device</p>
            <small>JPG, PNG or WEBP (Maximum 10 MB)</small>
          </div>
        )}

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          hidden
        />
      </label>

      {error && <p className="error-message">{error}</p>}

      {image && (
        <p className="selected-file">
          Selected: {image.name}
        </p>
      )}

      <button
        className="start-button"
        onClick={handleSubmit}
        disabled={!image || loading}
      >
        {loading ? "Analyzing Image..." : "Detect Plant Disease"}
      </button>
    </div>
  );
}

export default ImageUpload;
