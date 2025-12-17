import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import "./ColorInput.css";

function ColorInput({ onSubmit, onBack }) {
  const [colors, setColors] = useState({
    hair: "#000000",
    skin: "#f5d5c5",
    eyes: "#8b4513",
  });

  const handleColorChange = (type, value) => {
    setColors((prev) => ({ ...prev, [type]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(colors);
  };

  return (
    <div className="color-input">
      <button className="back-button" onClick={onBack}>
        <FaArrowLeft /> Back
      </button>

      <div className="color-card">
        <h2>Enter Your Colors</h2>
        <p className="color-instructions">
          Select the hex codes that best match your natural coloring
        </p>

        <form onSubmit={handleSubmit} className="color-form">
          <div className="color-field">
            <label>Hair Color</label>
            <div className="color-input-group">
              <input
                type="color"
                value={colors.hair}
                onChange={(e) => handleColorChange("hair", e.target.value)}
                className="color-picker"
              />
              <input
                type="text"
                value={colors.hair}
                onChange={(e) => handleColorChange("hair", e.target.value)}
                className="color-text"
                placeholder="#000000"
              />
            </div>
          </div>

          <div className="color-field">
            <label>Skin Color</label>
            <div className="color-input-group">
              <input
                type="color"
                value={colors.skin}
                onChange={(e) => handleColorChange("skin", e.target.value)}
                className="color-picker"
              />
              <input
                type="text"
                value={colors.skin}
                onChange={(e) => handleColorChange("skin", e.target.value)}
                className="color-text"
                placeholder="#f5d5c5"
              />
            </div>
          </div>

          <div className="color-field">
            <label>Eye Color</label>
            <div className="color-input-group">
              <input
                type="color"
                value={colors.eyes}
                onChange={(e) => handleColorChange("eyes", e.target.value)}
                className="color-picker"
              />
              <input
                type="text"
                value={colors.eyes}
                onChange={(e) => handleColorChange("eyes", e.target.value)}
                className="color-text"
                placeholder="#8b4513"
              />
            </div>
          </div>

          <button type="submit" className="submit-button">
            Find My Season
          </button>
        </form>
      </div>
    </div>
  );
}

export default ColorInput;
