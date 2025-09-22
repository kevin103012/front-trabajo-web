import './App.css';
import Progreso from './modules/index/progreso';
import manoIcon from './imgs/mano_icon_white.png';
import Logros from './modules/index/logros';
import Metodos from './modules/index/metodos';
import Entrenamiento from './Entrenamiento';
import TrainingSignLanguage from "./modules/index/TrainingSignLanguage";

import { Routes, Route } from "react-router-dom";


import Abecedario from './Abecedario';
import Palabras from './Palabras';
import Matematica from './Matematica';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Página principal */}
        <Route path="/" element={
          <div>
            <header className='header'>
              <div className='nav-container'>
                <img className='app-logo img-logo' src={manoIcon} alt="logo" />
                <div className='texto-header'>
                  <h1 className='SI-frase'>Signal IA</h1>
                  <p>Reconocimiento de señas con IA</p>
                </div>
              </div>
            </header>

            <div className='presentacion-container'>
              <h2>APRENDE LENGUAJE DE SEÑAS CON IA</h2>
              <p>
                Impulsa tu aprendizaje con una herramienta innovadora basada en Inteligencia Artificial,
                diseñada para facilitar la comunicación, promover la accesibilidad y transformar la manera
                de aprender lenguaje de señas.
              </p>
            </div>

            <div className='m-progreso-container'>
              <h2>TU PROGRESO</h2>
              <Progreso />
            </div>

            <div className='m-metodos-container'>
              <h2>MÉTODOS DE APRENDIZAJE</h2>
              <Metodos />
            </div>

            <div className='m-logros-container'>
              <h2>TUS LOGROS</h2>
              <Logros />
            </div>

            <div>
               <TrainingSignLanguage />
            </div>
          </div>
        } />

        {/* Página de la ruta /xd */}
     
        <Route path="/Abecedario" element={<Abecedario />} />
        <Route path="/Entrenamiento" element={<Entrenamiento />} />
        <Route path="/Palabras" element={<Palabras />} />
        <Route path="/Matematica" element={<Matematica />} />
      </Routes>
    </div>
  );
}

export default App;
