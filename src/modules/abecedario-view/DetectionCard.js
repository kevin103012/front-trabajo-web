import React from 'react';

const DetectedLetter = () => {
  return (
    <div className="detected-letter-box">
      <div className="detected-letter">A</div>
    </div>
  );
};

const AccuracyBox = () => {
  return (
    <div className="accuracy-box">
      <div className="accuracy">99% precisión</div>
    </div>
  );
};

const DetectionCard = () => {
  return (
    <div className="card detection-card">
      <div className="detection-section">
        <h3>Letra detectada</h3>
        <DetectedLetter />
        <AccuracyBox />
      </div>
      <div className="history-section">
        <h3>Historial de letras</h3>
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