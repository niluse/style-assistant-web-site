import React, { useState } from "react";
import { FaCamera, FaArrowLeft } from "react-icons/fa";
import "./ImageUpload.css";

function ImageUpload({ onImageUpload, onBack }) {
  const [preview, setPreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (preview) {
      setAnalyzing(true);
      onImageUpload({ image: preview });
    }
  };

  return (
    <div className="image-upload">
      <button className="back-button" onClick={onBack}>
        <FaArrowLeft /> Back
      </button>

      <div className="upload-card">
        <h2>Upload Your Photo</h2>
        <p className="upload-instructions">
          For best results, use a clear photo with natural lighting
        </p>

        <div className="upload-area">
          {!preview ? (
            <label className="upload-label">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="file-input"
              />
              <div className="upload-placeholder">
                <div className="upload-icon">
                  <FaCamera />
                </div>
                <span>Click to upload or drag and drop</span>
                <span className="upload-hint">PNG, JPG up to 10MB</span>
              </div>
            </label>
          ) : (
            <div className="preview-container">
              <img src={preview} alt="Preview" className="preview-image" />
              <button
                className="change-button"
                onClick={() => setPreview(null)}>
                Change Photo
              </button>
            </div>
          )}
        </div>

        {preview && (
          <button
            className="analyze-button"
            onClick={handleAnalyze}
            disabled={analyzing}>
            {analyzing ? "Analyzing..." : "Analyze My Colors"}
          </button>
        )}
      </div>
    </div>
  );
}

export default ImageUpload;
