
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Prediction from "./pages/Prediction";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* Navbar */}
        <header className="navbar">
          <h2>🌱 AgriVision AI</h2>
          <span>Smart Plant Disease Detection</span>
        </header>

        {/* Page Routing */}
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/prediction"
            element={<Prediction />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>

        {/* Footer */}
        <footer>
          © 2026 AgriVision AI | Smart Farming, Healthy Crops
        </footer>

      </div>
    </BrowserRouter>
  );
}
// App
// jhghugu
export default App;
