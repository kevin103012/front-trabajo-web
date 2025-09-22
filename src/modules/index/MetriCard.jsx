import React from 'react';

function MetricaCard({ icono, valor, descripcion, colorClass }) {
  return (
  
    <div className={`metrica-card ${colorClass}`} >
      {/* El icono ahora es una imagen */}
      <img src={icono} alt={descripcion} className="icono-imagen" style={{
        width:'90px' 
      }}/>
      <p className="valor">{valor}</p>
      <p className="descripcion">{descripcion}</p>
    </div>
  );
}

export default MetricaCard;