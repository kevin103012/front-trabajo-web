import React from "react";
import MetodosCard from "./MetodosCard";

// importa las imagenes
import abecedarioImg from '../../imgs/bloques.png';
import palabrasImg from '../../imgs/persona.png';
import matematicaImg from '../../imgs/pensar.png';
import entrenarImg from '../../imgs/ml.png';
import { useNavigate } from "react-router-dom";



function MetodosPrincipales() {

   
    const navigate = useNavigate(); // hook para navega
    return (
        <div className="metodos-container" style={{
      width:'80%', minHeight:'250px', background:'transparent', margin:'auto', display:'flex',flexDirection:'row',
      flexBasis:'250px', color:'#000000' ,fontFamily:'poppins' , fontWeight:'bold', letterSpacing:'1px', gap:'0',
      alignItems:'center',
        justifyContent:'space-around'
    }}>
        <MetodosCard 
            icono={abecedarioImg} 
            valor="ABECEDARIO"
            buttonText="COMENZAR"
            metodoClass="abecedario-card"
            onClick={() => navigate('/Abecedario')}
            />

        <MetodosCard 
            icono={palabrasImg} 
            valor="PALABRAS"
            buttonText="COMENZAR"
            metodoClass="palabras-card"
            onClick={() => navigate('/Palabras')}
            />

        <MetodosCard 
                icono={matematicaImg} 
                valor="MATEMÁTICA"
                buttonText="COMENZAR"
                metodoClass="matematica-card"
                onClick={() => navigate('/Matematica')}
            />

        <MetodosCard 
                icono={entrenarImg} 
                valor="ENTRENAR"
                buttonText="COMENZAR"
                metodoClass="entrenar-card"
                onClick={() => navigate('/Entrenamiento')}
            />
            




        </div>



    )
}

export default MetodosPrincipales;