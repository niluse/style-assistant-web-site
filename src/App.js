import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import InputMethod from "./components/InputMethod";
import ImageUpload from "./components/ImageUpload";
import ColorInput from "./components/ColorInput";
import Results from "./components/Results";

function App() {
  const [inputMethod, setInputMethod] = useState(null);
  const [colorData, setColorData] = useState(null);
  const [result, setResult] = useState(null);

  const handleMethodSelect = (method) => {
    setInputMethod(method);
    setResult(null);
  };

  const handleImageUpload = (imageData) => {
    setColorData(imageData);
    // Simulate analysis
    analyzeColors(imageData);
  };

  const handleColorSubmit = (colors) => {
    setColorData(colors);
    analyzeColors(colors);
  };

  const analyzeColors = (data) => {
    // Placeholder for actual color analysis logic
    setTimeout(() => {
      setResult({
        season: "Bright Spring",
        description:
          "You have warm, clear, and bright coloring with high contrast.",
        palette: [
          "#FF6B6B",
          "#4ECDC4",
          "#FFE66D",
          "#95E1D3",
          "#F38181",
          "#AA96DA",
          "#FCBAD3",
          "#A8E6CF",
          "#FFD93D",
          "#6BCF7F",
          "#C7CEEA",
          "#FFEAA7",
        ],
        recommendations: [
          "Wear bright, clear colors with warm undertones",
          "Avoid muted or dusty colors",
          "Best metals: Gold and warm-toned jewelry",
          "Makeup: Warm peachy tones and coral lipsticks",
        ],
      });
    }, 1500);
  };

  const handleReset = () => {
    setInputMethod(null);
    setColorData(null);
    setResult(null);
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        {!inputMethod && <InputMethod onMethodSelect={handleMethodSelect} />}

        {inputMethod === "image" && !result && (
          <ImageUpload onImageUpload={handleImageUpload} onBack={handleReset} />
        )}

        {inputMethod === "manual" && !result && (
          <ColorInput onSubmit={handleColorSubmit} onBack={handleReset} />
        )}

        {result && <Results result={result} onReset={handleReset} />}
      </main>
    </div>
  );
}

export default App;
