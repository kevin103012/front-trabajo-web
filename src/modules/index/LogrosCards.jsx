import React from 'react';

function LogroCard({ icono, valor, descripcion, colorClass }) {
  return (
  
    <div className={`logro-card ${colorClass}`} >
      {/* El icono ahora es una imagen */}
      <img src={icono} alt={descripcion} className="logro-imagen" style={{
        width:'90px' 
      }}/>
      <p className="valor">{valor}</p>
      <p className="descripcion">{descripcion}</p>
    </div>
  );
}

export default LogroCard;