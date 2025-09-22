import React from 'react';
import LogrosCard from './LogrosCards';
// Importa las imágenes
import iconoSena from '../../imgs/alfabeto.png';
import iconoPuntaje from '../../imgs/cerebro.png';
import iconoFuego from '../../imgs/fuego.png';


function LogrosPrincipales() {
    return (
        <div className="logros-container"
           style={{
      width:'80%', height:'250px', background:'transparent', margin:'auto', display:'flex',flexDirection:'row',
      flexBasis:'250px', color:'#000000' ,fontFamily:'poppins' , fontWeight:'bold', letterSpacing:'1px', gap:'0',
      alignItems:'center',
        justifyContent:'space-around'
    }}
        >
            <LogrosCard 
                icono={iconoSena} 
                valor="ABECEDARIO COMPLETO" 
                descripcion="Ha logrado dominar todas las letras del abecedario en lenguaje de señas." 
                colorClass="LogroAbecedario"
            />
            <LogrosCard
                icono={iconoPuntaje}    
                valor="MATEMATICA COMPLETA"
                descripcion="Ha completado con éxito el módulo de matemáticas en lenguaje de señas."
                colorClass="LogroMatematica"
            />
            <LogrosCard
                icono={iconoFuego}
                valor="RACHA DE 30 DÍAS"
                descripcion="Ha mantenido una racha de aprendizaje diaria durante 30 días consecutivos."
                colorClass="LogroRacha"
            />
        </div>





)
    

}

export default LogrosPrincipales;