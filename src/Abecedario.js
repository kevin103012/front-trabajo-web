import React from 'react';
//import CameraCard from './modules/abecedario-view/CameraCard';
//import DetectionCard from './modules/abecedario-view/DetectionCard';
import AbecedarioRec from './modules/abecedario-view/AbecedarioRec';
//  import './stylesLetra.css';

function Abecedario() {
  return (
    <div className="container">
      <div className="header-bar">
        <span>&#8592; Volver al menú</span>
      </div>
      <div className="main-content">
        <AbecedarioRec />
      </div>
    </div>
  );
}

export default Abecedario;