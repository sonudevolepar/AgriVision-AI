
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <p className="tagline">
            🌱 AI POWERED SMART FARMING
          </p>

          <h1>
            Detect Plant Diseases
            <span> With AgriVision AI</span>
          </h1>

          <p className="hero-description">
            Protect your crops with Artificial Intelligence.
            Upload a plant leaf image and detect diseases
            quickly with our AI-powered system.
          </p>

          <button
            className="get-started-btn"
            onClick={() => navigate("/prediction")}
          >
            Get Started →
          </button>

        </div>

        {/* Hero Image */}
        <div className="hero-image">

          <div className="plant-icon">🌿</div>

          <h2>Healthy Crops</h2>

          <p>Smart Farming, Better Future</p>

        </div>

      </section>

      {/* Features Section */}
      <section className="features">

        <h2>Why Choose AgriVision AI?</h2>

        <div className="feature-grid">

          {/* Feature 1 */}
          <div className="feature-card">

            <span>🔍</span>

            <h3>AI Disease Detection</h3>

            <p>
              Detect plant diseases using AI and deep learning.
            </p>

          </div>

          {/* Feature 2 */}
          <div className="feature-card">

            <span>⚡</span>

            <h3>Fast Prediction</h3>

            <p>
              Get quick results by uploading a leaf image.
            </p>

          </div>

          {/* Feature 3 */}
          <div className="feature-card">

            <span>💊</span>

            <h3>Disease Solutions</h3>

            <p>
              Get helpful recommendations for crop care.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;
