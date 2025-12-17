# Style Assistant

A professional React application that determines your 12-season color palette based on your photo or manual color input.

## Features

- **Image Upload**: Upload your photo for automatic color analysis
- **Manual Input**: Enter hex codes for hair, skin, and eye colors
- **12-Season Analysis**: Get personalized color season results
- **Color Palette**: View your perfect color palette with hex codes
- **Style Recommendations**: Receive tailored styling advice

## Installation

```bash
npm install
```

## Running the App

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Building for Production

```bash
npm run build
```

## Project Structure

```
style-assistant/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── InputMethod.js
│   │   ├── InputMethod.css
│   │   ├── ImageUpload.js
│   │   ├── ImageUpload.css
│   │   ├── ColorInput.js
│   │   ├── ColorInput.css
│   │   ├── Results.js
│   │   └── Results.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Next Steps

To implement actual color analysis:

1. Integrate a color analysis API or library
2. Add image processing for extracting dominant colors
3. Implement the 12-season color theory algorithm
4. Connect to a backend service for processing

## Technologies Used

- React 18
- CSS3 with modern features
- Responsive design for mobile and desktop
