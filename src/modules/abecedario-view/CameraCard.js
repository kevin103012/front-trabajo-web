import React, { useRef } from 'react';
import Webcam from 'react-webcam';

const CameraCard = () => {
  const webcamRef = useRef(null);

  const handleActivate = () => {
    console.log("Cámara activada");
  };

  const handleStop = () => {
    console.log("Cámara detenida");
  };
  
  return (
    <div className="card camera-card">
      <div className="camera-section">
        {/* Aquí la posición del `status-indicator` cambia, pero el código es el mismo */}
        <div className="camera-feed-container">
          <div className="status-indicator">
            <span className="dot"></span>
            <span>Escaneando</span>
          </div>
          <Webcam
            ref={webcamRef}
            mirrored={true}
            className="camera-feed"
            videoConstraints={{
              facingMode: "user"
            }}
          />
        </div>
      </div>
      <div className="buttons-section">
        <button className="btn activate-btn" onClick={handleActivate}>ACTIVAR</button>
        <button className="btn stop-btn" onClick={handleStop}>DETENER</button>
        <button className="btn guide-btn">GUÍA</button>
        <button className="btn progress-btn">PROGRESO</button>
      </div>
      <div className="instructions-section">
        <h3>Indicaciones de uso:</h3>
        <ul>
          <li>El usuario ha de activar la cámara para que empiece el reconocimiento de las letras</li>
          <li>Presionar el botón de GUÍA para observar las señas exactas</li>
          <li>Si el porcentaje de precisión supera el 95% habrá logrado desbloquear una nueva seña :D</li>
        </ul>
      </div>
    </div>
  );
};

export default CameraCard;