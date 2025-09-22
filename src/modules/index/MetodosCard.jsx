import React from 'react';

function MetodosCard({ icono, valor, descripcion,buttonText, metodoClass ,onClick}) {
  return (
    <div className={`metodo-card ${metodoClass}`} >
      {/* El icono ahora es una imagen */}
      <img src={icono} alt={descripcion} className="logro-imagen" style={{
        width:'110px' 
      }}/>
      <p className="valor">{valor}</p>
      <button className='btn-metodo-card' onClick={onClick}>{buttonText}</button>
    </div>
  
)}

export default MetodosCard;