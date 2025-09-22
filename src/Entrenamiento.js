import React from 'react';
import './estilosEntrenamiento.css';

const Entrenamiento = () => {
  // Definimos las etiquetas dentro del componente
  const etiquetas = ["A", "B"];

  return (
    <div className="container">
      {/* Franja superior */}
      <div className="top-bar">
        <span className="volver">⬅ Volver al menú</span>
        <span className="titulo-bar">ENTRENAMIENTO DE MODELOS IA</span>
      </div>

      {/* Tarjeta */}
      <div className="card">
        <h2>CREAR NUEVO MODELO</h2>

        {/* Formulario */}
        <div className="form">
          <div>
            <label htmlFor="nombre">Nombre del modelo:</label>
            <input type="text" id="nombre" value="ABECEDARIO" readOnly />
          </div>

          <div>
            <label htmlFor="tipo">Tipo de modelo:</label>
            <input type="text" id="tipo" value="SOLITARIO" readOnly />
          </div>

          {/* Contenedor de etiquetas, cada input en su propio div */}
          <div className="etiquetas">
            {etiquetas.map((etiqueta, i) => (
              <div key={i}>
                <input type="text" value={etiqueta} readOnly />
              </div>
            ))}
          </div>

          <div className="add-label">+ agregar etiqueta</div>
        </div>

        {/* Botones */}
        <div className="buttons">
          <button className="btn cancelar">CANCELAR</button>
          <button className="btn entrenar">ENTRENAR MODELO</button>
        </div>
      </div>
    </div>
  );
};

export default Entrenamiento;
