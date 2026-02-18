
import React from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const ParagraphInput: React.FC<Props> = ({ value, onChange, onAnalyze, isLoading }) => {
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 transform transition hover:scale-[1.01]">
      <div className="flex justify-between items-center mb-4">
        <label className="text-xl font-bold text-gray-700 flex items-center gap-2">
          <i className="fas fa-pencil-alt text-blue-500"></i>
          Escribe tu párrafo aquí
        </label>
        <span className="text-sm text-gray-400 font-medium">
          {wordCount} palabras | {charCount} caracteres
        </span>
      </div>
      
      <textarea
        className="w-full h-48 p-4 border-2 border-blue-100 rounded-xl focus:border-blue-400 focus:ring-0 text-lg text-gray-700 resize-none transition"
        placeholder="Había una vez un pequeño robot que quería aprender a bailar..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <button
        onClick={onAnalyze}
        disabled={isLoading || value.trim().length < 10}
        className={`w-full mt-6 py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3 transition-all duration-300 ${
          isLoading || value.trim().length < 10
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg hover:shadow-orange-200 hover:-translate-y-1 active:scale-95'
        }`}
      >
        {isLoading ? (
          <>
            <i className="fas fa-spinner fa-spin"></i>
            Analizando tu magia...
          </>
        ) : (
          <>
            <i className="fas fa-wand-sparkles"></i>
            ¡Revisar mi párrafo!
          </>
        )}
      </button>
      {value.trim().length < 10 && !isLoading && (
        <p className="text-center text-sm text-gray-400 mt-2 italic">
          Escribe al menos un poquito más para poder ayudarte.
        </p>
      )}
    </div>
  );
};

export default ParagraphInput;
