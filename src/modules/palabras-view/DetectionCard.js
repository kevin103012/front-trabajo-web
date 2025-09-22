import React from 'react';
import DetectedWord from './DetectedWord';
import AccuracyPercentage from './AccuracyPercentage';

const DetectionCard = () => {
  return (
    <div className="card detection-card">
      <div className="detection-section-word">
        <h3>PALABRA DETECTADA:</h3>
        <div className="detected-word-box">
          <DetectedWord />
        </div>
        <div className="accuracy-box">
          <AccuracyPercentage />
        </div>
      </div>
      <div className="history-section">
        <h3>Historial de palabras</h3>
        <div className="history-display">
          <span>_</span>
          <span>_</span>
          <span>_</span>
          <span>_</span>
        </div>
        <button className="btn clear-btn">limpiar</button>
      </div>
    </div>
  );
};

export default DetectionCard;