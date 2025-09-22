import React from "react";

const TrainingSignLanguage = () => {
  return (
    <div className="w-full min-h-screen bg-white font-poppins flex flex-col items-center py-6">
      {/* Header */}
      <div className="w-[90%] bg-[#8B1C1C] text-white font-bold text-center text-xl py-3 rounded-t-xl">
        ENTRENANDO: ABECEDARIO
        <div className="text-sm font-normal">Modelo personalizado</div>
      </div>

      {/* Main Content */}
      <div className="w-[90%] bg-white border-4 border-[#8B1C1C] rounded-b-xl p-4 grid grid-cols-3 gap-4">
        {/* Cámara */}
        <div className="bg-[#8B1C1C] rounded-xl flex flex-col items-center justify-center p-4">
          <h3 className="text-white text-sm font-bold mb-2">
            Cámara de Entrenamiento
          </h3>
          <div className="bg-black w-full h-60 rounded-lg flex items-center justify-center">
            <span className="text-green-400 font-bold">Escaneando</span>
          </div>
        </div>

        {/* Entrenamiento */}
        <div className="col-span-2 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Letra A */}
            <div className="bg-[#8B1C1C] text-white p-4 rounded-xl flex flex-col items-center">
              <h4 className="text-lg font-bold">A</h4>
              <p className="text-sm">0 de 300</p>
              <button className="bg-[#63C0F5] mt-2 text-black px-3 py-1 rounded-md font-bold">
                RECOLECTAR DATOS
              </button>
            </div>

            {/* Letra B */}
            <div className="bg-[#8B1C1C] text-white p-4 rounded-xl flex flex-col items-center">
              <h4 className="text-lg font-bold">B</h4>
              <p className="text-sm">0 de 300</p>
              <button className="bg-[#63C0F5] mt-2 text-black px-3 py-1 rounded-md font-bold">
                RECOLECTAR DATOS
              </button>
            </div>
          </div>

          {/* Requisitos */}
          <div className="bg-[#E6BEBE] text-[#8B1C1C] p-3 rounded-lg text-sm font-medium">
            <ul className="list-disc list-inside">
              <li>Crear señas nuevas</li>
              <li>Muestra una mano</li>
              <li>Todo modelo será vestido</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="flex gap-4 mt-6">
        <div className="bg-[#47D1C2] text-white px-4 py-2 rounded-lg font-bold">
          12 Modelos totales
        </div>
        <div className="bg-[#B7E55B] text-black px-4 py-2 rounded-lg font-bold">
          99.9% Precisión
        </div>
        <div className="bg-[#F1D36B] text-black px-4 py-2 rounded-lg font-bold flex items-center">
          ✅ Listo para entrenar
        </div>
      </div>
    </div>
  );
};

export default TrainingSignLanguage;
