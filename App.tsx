
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ParagraphInput from './components/ParagraphInput';
import FeedbackDisplay from './components/FeedbackDisplay';
import { AnalysisResponse, AppState } from './types';
import { analyzeParagraph } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    inputText: '',
    isAnalyzing: false,
    results: null,
    error: null,
  });

  const handleInputChange = (val: string) => {
    setState(prev => ({ ...prev, inputText: val, error: null }));
  };

  const handleAnalyze = useCallback(async () => {
  if (!state.inputText.trim()) return;

  setState(prev => ({ ...prev, isAnalyzing: true, error: null }));

  try {
    const results = await analyzeParagraph(state.inputText);

    setState(prev => ({
      ...prev,
      isAnalyzing: false,
      results,
      error: null
    }));

  } catch (err) {
    console.error(err);
    setState(prev => ({
      ...prev,
      isAnalyzing: false,
      error: "Ocurrió un error al analizar el párrafo."
    }));
  }
}, [state.inputText]);

  return (
    <div className="min-h-screen pb-12 overflow-x-hidden">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4">
        <section className="mb-12">
          <ParagraphInput 
            value={state.inputText} 
            onChange={handleInputChange} 
            onAnalyze={handleAnalyze}
            isLoading={state.isAnalyzing}
          />

          {state.error && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 animate-bounce">
              <i className="fas fa-exclamation-triangle"></i>
              <span>{state.error}</span>
            </div>
          )}
        </section>

        {state.isAnalyzing && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="relative w-24 h-24 mb-6">
              <i className="fas fa-hat-wizard text-indigo-500 text-6xl absolute top-0 left-0"></i>
              <i className="fas fa-sparkles text-yellow-400 text-2xl absolute -top-2 -right-2 animate-ping"></i>
            </div>
            <h2 className="text-2xl font-bold text-indigo-600 text-center">
              Mis duendes mágicos están revisando tu párrafo...
            </h2>
            <p className="text-gray-500 mt-2">Esto solo tomará unos segundos.</p>
          </div>
        )}

        {state.results && !state.isAnalyzing && (
          <FeedbackDisplay results={state.results} />
        )}
      </main>

      <footer className="mt-20 border-t border-gray-200 py-8 text-center text-gray-400">
        <p className="text-sm">
          Hecho con ❤️ para los futuros grandes escritores del Grado 5.
        </p>
      </footer>
    </div>
  );
};

export default App;
