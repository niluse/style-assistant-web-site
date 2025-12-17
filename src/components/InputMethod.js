import React from "react";
import { FaCamera, FaPalette } from "react-icons/fa";
import "./InputMethod.css";

function InputMethod({ onMethodSelect }) {
  return (
    <div className="input-method">
      <div className="explanation-section">
        <h2 className="explanation-title">
          What is the 12 Season Color Analysis?
        </h2>
        <p className="explanation-text">
          The 12 Season Color Analysis is a sophisticated color theory system
          that helps you discover which colors naturally complement your unique
          combination of skin tone, hair color, and eye color. Unlike the
          traditional 4-season system, the 12-season approach provides more
          nuanced and personalized results by considering undertones, contrast
          levels, and color intensity.
        </p>
        <p className="explanation-text">
          Each season has its own distinct palette of colors that will make you
          look vibrant, healthy, and confident. Wearing your season's colors can
          enhance your natural beauty, while wearing colors outside your palette
          may make you appear washed out or tired. Discover your perfect colors
          and transform your wardrobe today!
        </p>
      </div>

      <h2 className="method-title">How would you like to get started?</h2>
      <div className="method-cards">
        <div className="method-card" onClick={() => onMethodSelect("image")}>
          <div className="card-icon">
            <FaCamera />
          </div>
          <h3>Upload Photo</h3>
          <p>Upload your photo and let us analyze your natural coloring</p>
        </div>

        <div className="method-card" onClick={() => onMethodSelect("manual")}>
          <div className="card-icon">
            <FaPalette />
          </div>
          <h3>Enter Colors</h3>
          <p>Manually input your hair, skin, and eye color hex codes</p>
        </div>
      </div>
    </div>
  );
}

export default InputMethod;
