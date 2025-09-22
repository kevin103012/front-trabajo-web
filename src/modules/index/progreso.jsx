import React from 'react';
import MetricaCard from './MetriCard';
// Importa las imágenes
import iconoSena from '../../imgs/copa.png';
import iconoPuntaje from '../../imgs/target.png';
import iconoRacha from '../../imgs/rayo.png';
import iconoTiempo from '../../imgs/reloj.png';

function MetricasPrincipales() {
  return (
    <div className="metricas-container" style={{
      width:'80%', height:'250px', background:'transparent', margin:'auto', display:'flex',flexDirection:'row',
      flexBasis:'250px', color:'#000000' ,fontFamily:'poppins' , fontWeight:'bold', letterSpacing:'1px', gap:'0',
      alignItems:'center',
        justifyContent:'space-around'
    }}>
      <MetricaCard 
        icono={iconoSena} 
        valor="12" 
        descripcion="SEÑAS DOMINADAS" 
        colorClass="azul" 

      />
      <MetricaCard 
        icono={iconoPuntaje} 
        valor="99.99%" 
        descripcion="PUNTAJE GENERAL" 
        colorClass="rosa" 
      />
      <MetricaCard 
        icono={iconoRacha} 
        valor="5531" 
        descripcion="MEJOR RACHA" 
        colorClass="amarillo" 
      />
      <MetricaCard 
        icono={iconoTiempo} 
        valor="44 s" 
        descripcion="MEJOR TIEMPO" 
        colorClass="verde" 
      />
    </div>
  );
}

export default MetricasPrincipales;