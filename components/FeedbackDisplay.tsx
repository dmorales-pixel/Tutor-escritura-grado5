import React from 'react';
import { AnalysisResponse } from '../types';

interface Props {
  results: AnalysisResponse;
}

const FeedbackDisplay: React.FC<Props> = ({ results }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-xl p-8 border-4 border-dashed border-blue-200">
        <h3 className="text-2xl font-bold text-indigo-600 mb-8 text-center">
          Tu Informe de Escritura ✨
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-blue-50 p-5 rounded-2xl">
            <h4 className="font-bold text-blue-700 mb-2">🎯 Oración inicial</h4>
            <p>{results.oracionInicial}</p>
          </div>

          <div className="bg-purple-50 p-5 rounded-2xl">
            <h4 className="font-bold text-purple-700 mb-2">🔗 Conectores</h4>
            <p>{results.conectores}</p>
          </div>

          <div className="bg-green-50 p-5 rounded-2xl">
            <h4 className="font-bold text-green-700 mb-2">🏁 Cierre</h4>
            <p>{results.cierre}</p>
          </div>

          <div className="bg-yellow-50 p-5 rounded-2xl">
            <h4 className="font-bold text-yellow-700 mb-2">📊 Cantidad de oraciones</h4>
            <p>{results.cantidadOraciones}</p>
          </div>

        </div>

        <div className="mt-8 bg-orange-50 rounded-2xl p-6">
          <h4 className="text-xl font-bold text-orange-700 mb-4">
            💡 Sugerencias para mejorar
          </h4>

          <ul className="space-y-3">
            {results.sugerencias.map((sug, idx) => (
              <li key={idx} className="bg-white p-4 rounded-xl shadow">
                {idx + 1}. {sug}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FeedbackDisplay;
