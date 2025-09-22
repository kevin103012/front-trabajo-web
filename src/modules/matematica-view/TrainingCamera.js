// src/components/TrainingCamera.js

import React from 'react';

const TrainingCamera = () => {
  return (
    <div className="card training-camera">
      <div className="card-header">
        <h2>Cámara de Entrenamiento</h2>
        <span className="camera-icon">❐</span>
      </div>
      <div className="camera-view">
        <div className="scan-indicator">
          <span></span> Escaneando
        </div>
      </div>
      <div className="usage-instructions">
        <h3>Indicaciones de use:</h3>
        <ul>
          <li>El usuario a de activar la cámara para que empiece el reconocimiento de las letras</li>
          <li>Presionar el botón de GUÍA para observar las señas exactas</li>
          <li>Si el porcentaje de precisión supera el 95% habrá logrado desbloquear una nueva seña.</li>
        </ul>
      </div>
    </div>
  );
};

export default TrainingCamera;