// src/App.js

import React from 'react';
import './estilosMatematica.css';
import TrainingCamera from './modules/matematica-view/TrainingCamera';
import Instructions from './modules/matematica-view/Instructions';
import StatsDisplay from './modules/matematica-view/StatsDisplay';
import ActionButtons from './modules/matematica-view/ActionButtons';

function Matematica() {
  return (
    <div className="app-container">
      <header className="app-header">
        <a href="#" className="back-link">← Volver al menú</a>
        <h1>Entrenando la palabra: <strong>PAPÁ</strong></h1>
        <p>Expresión para realizar una acción</p>
      </header>
      <main className="main-content">
        <div className="left-panel">
          <TrainingCamera />
          <StatsDisplay />
        </div>
        <div className="right-panel">
          <Instructions />
          <ActionButtons />
        </div>
      </main>
    </div>
  );
}

export default Matematica;