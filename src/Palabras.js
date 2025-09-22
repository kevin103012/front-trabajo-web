import React from 'react';
import CameraCard from './modules/palabras-view/CameraCard';
import DetectionCard from './modules/palabras-view/DetectionCard';
import './stylesPalabras.css';

function Palabras() {
  return (
    <div className="container">
      <div className="header-bar">
        <button className="back-button">
          <span>&#8592; Volver al menú</span>
        </button>
      </div>
      <div className="main-content">
        <CameraCard />
        <DetectionCard />
      </div>
    </div>
  );
}

export default Palabras;