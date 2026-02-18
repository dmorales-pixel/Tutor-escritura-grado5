
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-8 px-4 shadow-lg rounded-b-3xl mb-8">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className="bg-white p-4 rounded-full mb-4 shadow-inner">
          <i className="fas fa-magic text-indigo-500 text-4xl"></i>
        </div>
        <h1 className="text-4xl font-bold mb-2 tracking-tight">Revisor Mágico de Párrafos</h1>
        <p className="text-blue-100 text-lg max-w-md">
          ¡Hola! Soy tu asistente de escritura. Juntos haremos que tus párrafos brillen como estrellas. ✨
        </p>
      </div>
    </header>
  );
};

export default Header;
