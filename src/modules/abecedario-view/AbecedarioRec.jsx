import React, { useEffect, useRef, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import { Hands } from "@mediapipe/hands";
import { Camera } from "@mediapipe/camera_utils";
import "../../AbecedarioRec.css";

export default function AbecedarioRec() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [model, setModel] = useState(null);
  const [running, setRunning] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [handVisible, setHandVisible] = useState(false);

  const [currentLetter, setCurrentLetter] = useState(null);
  const [confidence, setConfidence] = useState(null);

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("hand_history");
    return saved ? JSON.parse(saved) : [];
  });

  const [progressData, setProgressData] = useState(() => {
    const saved = localStorage.getItem("hand_progress");
    return saved ? JSON.parse(saved) : {};
  });

  const [showGuide, setShowGuide] = useState(false);
  const [showProgress, setShowProgress] = useState(false);

  // Guardar datos en el almacenamiento local
  useEffect(() => { localStorage.setItem("hand_history", JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem("hand_progress", JSON.stringify(progressData)); }, [progressData]);

  // Cargar modelo TFJS
  useEffect(() => {
    async function loadModel() {
      try {
        const loadedModel = await tf.loadLayersModel("/model/model.json");
        setModel(loadedModel);
        console.log("✅ Modelo cargado correctamente");
      } catch (err) {
        console.error("❌ Error cargando modelo:", err);
      }
    }
    loadModel();
  }, []);

  // Normalizar landmarks
  const normalizeLandmarks = (landmarks) => {
    if (!landmarks || landmarks.length === 0) return [];
    const coords = landmarks.map(l => [l.x, l.y, l.z]);
    const wrist = coords[0];
    return coords.flatMap(([x, y, z]) => [x - wrist[0], y - wrist[1], z - wrist[2]]);
  };

  // Callback de resultados de MediaPipe
  const onResults = async (results) => {
    const handDetected = results.multiHandLandmarks && results.multiHandLandmarks.length > 0;
    setHandVisible(handDetected);

    if (!model || !handDetected) {
      setCurrentLetter(null);
      setConfidence(null);
      const ctx = canvasRef.current.getContext("2d");
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      return;
    }

    // Dibujar landmarks y letra
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    const landmarks = results.multiHandLandmarks[0];

    // Preprocesar landmarks para el modelo
    const input = normalizeLandmarks(landmarks);
    const tensor = tf.tensor([input]);

    // Hacer la predicción
    const output = model.predict(tensor);
    const probs = await output.data();
    const maxIndex = probs.indexOf(Math.max(...probs));
    const confidenceValue = Math.max(...probs);
    const detectedLetter = String.fromCharCode(65 + maxIndex);

    setCurrentLetter(detectedLetter);
    setConfidence(confidenceValue);

    if (confidenceValue > 0.9) {
      setHistory(prev => [...prev, { letter: detectedLetter, confidence: confidenceValue, timestamp: Date.now() }]);
      setProgressData(prev => ({ ...prev, [detectedLetter]: (prev[detectedLetter] || 0) + 1 }));
    }

    tf.dispose([tensor, output]);

    // Dibujar los landmarks en el canvas
    ctx.fillStyle = "red";
    ctx.font = "30px Arial";
    ctx.fillText(detectedLetter, 20, 50);
    ctx.fillText(`${(confidenceValue * 100).toFixed(1)}%`, 20, 100);
    landmarks.forEach(l => {
      ctx.beginPath();
      ctx.arc(l.x * canvasRef.current.width, l.y * canvasRef.current.height, 5, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

  // Iniciar la cámara y MediaPipe
  const startCamera = () => {
    if (!videoRef.current) return;
    const hands = new Hands({ locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}` });
    hands.setOptions({ maxNumHands: 1, modelComplexity: 1, minDetectionConfidence: 0.7, minTrackingConfidence: 0.7 });
    hands.onResults(onResults);

    const camera = new Camera(videoRef.current, {
      onFrame: async () => await hands.send({ image: videoRef.current }),
      width: 640,
      height: 480
    });
    camera.start();
    setRunning(true);
    setScanning(true);
  };

  // Detener la cámara
  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) stream.getTracks().forEach(track => track.stop());
    setRunning(false);
    setScanning(false);
    setHandVisible(false);

    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const clearHistory = () => { setHistory([]); localStorage.removeItem("hand_history"); };
  const clearProgress = () => { setProgressData({}); localStorage.removeItem("hand_progress"); };

  return (
    <div className="recognition-container">
      <div className="left-panel">
        <div className="video-box" style={{ position: "relative" }}>
          <video ref={videoRef} width="320" height="240" className="video-feed" />
          <canvas ref={canvasRef} width="320" height="240" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }} />
          <p className={`status ${handVisible ? "on" : "off"}`}>● {handVisible ? "Escaneando" : "Apagado"}</p>
        </div>
        <div className="buttons">
          <button className="btn green" onClick={startCamera}>ACTIVAR</button>
          <button className="btn red" onClick={stopCamera}>DETENER</button>
          <button className="btn yellow" onClick={() => setShowGuide(true)}>GUÍA</button>
          <button className="btn blue" onClick={() => setShowProgress(true)}>PROGRESO</button>
        </div>
      </div>

      <div className="right-panel">
        <div className="letter-box">
          <h3>Letra detectada</h3>
          <div className="letter">{handVisible && currentLetter ? currentLetter : "-"}</div>
          <p className="confidence">{handVisible && confidence ? `${(confidence * 100).toFixed(2)}% de precisión` : "---"}</p>
        </div>
        <div className="history-box">
          <h4>Historial de letras</h4>
          <div className="history">{history.map((h, i) => <span key={i}>{h.letter} </span>)}</div>
          <button className="btn clear" onClick={clearHistory}>limpiar</button>
        </div>
      </div>

      {showGuide && (
        <div className="modal">
          <div className="modal-content">
            <h3>Guía de señas</h3>
            <img src="../assets/guia.jpeg" alt="Guía" />
            <button className="btn" onClick={() => setShowGuide(false)}>Cerrar</button>
          </div>
        </div>
      )}

      {showProgress && (
        <div className="modal">
          <div className="modal-content">
            <h3>Progreso</h3>
            <ul>
              {Object.entries(progressData).map(([letter, count]) => (
                <li key={letter}>{letter} → {count} veces</li>
              ))}
            </ul>
            <button className="btn clear" onClick={clearProgress}>resetear</button>
            <button className="btn" onClick={() => setShowProgress(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}