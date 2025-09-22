// src/components/Instructions.js

import React from 'react';
// Importa tu imagen. Asegúrate de crear la carpeta 'assets' en 'src'.
import trainingImage from '../assets/training-image.jpg'; 

const Instructions = () => {
  return (
    <div className="card instructions">
      <h2>INSTRUCCIONES</h2>
      <ol>
        <li>Muestra tu mano estirando los dedos para poder formar la letra P</li>
        <li>Para formar la letra A con un puño al pulgar encima de los dedos</li>
        <li>Repite la letra P y A para formar la palabra PAPÁ</li>
      </ol>
      <img src={trainingImage} alt="Padre e hijo aprendiendo" className="instructions-image" />
    </div>
  );
};

export default Instructions;