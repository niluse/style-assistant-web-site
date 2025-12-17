import React from "react";
import "./Results.css";

function Results({ result, onReset }) {
  return (
    <div className="results">
      <div className="results-card">
        <div className="results-header">
          <h2>Your Color Season</h2>
          <h3 className="season-name">{result.season}</h3>
          <p className="season-description">{result.description}</p>
        </div>

        <div className="palette-section">
          <h4>Your Perfect Palette</h4>
          <div className="color-palette">
            {result.palette.map((color, index) => (
              <div key={index} className="palette-color">
                <div
                  className="color-swatch"
                  style={{ backgroundColor: color }}
                />
                <span className="color-code">{color}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="recommendations-section">
          <h4>Style Recommendations</h4>
          <ul className="recommendations-list">
            {result.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>

        <button className="reset-button" onClick={onReset}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default Results;
