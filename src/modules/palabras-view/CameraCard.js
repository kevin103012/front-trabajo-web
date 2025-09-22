import React, { useRef } from 'react';
import Webcam from 'react-webcam';

const CameraCard = () => {
  const webcamRef = useRef(null);

  const handleSelectWord = () => {
    console.log("Seleccionar palabra presionado");
  };

  const handleActivate = () => {
    console.log("Activar presionado");
  };

  const handleStop = () => {
    console.log("Detener presionado");
  };

  return (
    <div className="card camera-card">
      <div className="camera-content-wrapper"> {/* Contenedor para la cámara y los botones */}
        <div className="camera-section">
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
        <div className="buttons-section side-buttons">
          <button className="btn select-btn" onClick={handleSelectWord}>SELECCIONE LA PALABRA</button>
          <button className="btn activate-btn" onClick={handleActivate}>ACTIVAR</button>
          <button className="btn stop-btn" onClick={handleStop}>DETENER</button>
        </div>
      </div>
      <div className="instructions-section">
        <h3>Indicaciones de uso:</h3>
        <ul>
          <li>Seleccione la palabra a practicar</li>
          <li>El usuario ha de activar la cámara para que empiece el reconocimiento de las letras</li>
          <li>Presionar el botón de GUÍA para observar las señas exactas</li>
          <li>Si el porcentaje de precisión supera el 95% habrá logrado desbloquear una nueva seña :D</li>
        </ul>
      </div>
    </div>
  );
};

export default CameraCard;