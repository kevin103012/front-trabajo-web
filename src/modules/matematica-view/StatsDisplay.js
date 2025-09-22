// src/components/StatsDisplay.js

import React from 'react';

const StatsDisplay = () => {
  return (
    <div className="stats-container">
      <div className="stat-box attempts">
        <div className="stat-value">12</div>
        <div className="stat-label">Intentos</div>
      </div>
      <div className="stat-box correct">
        <div className="stat-value">09</div>
        <div className="stat-label">Aciertos</div>
      </div>
      <div className="stat-box precision">
        <div className="stat-value">99.9 %</div>
        <div className="stat-label">Precisión</div>
      </div>
    </div>
  );
};

export default StatsDisplay;