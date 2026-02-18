
export interface AnalysisResponse {
  oracionInicial: string;
  conectores: string;
  cierre: string;
  cantidadOraciones: string;
  sugerencias: string[];
}

export interface AppState {
  inputText: string;
  isAnalyzing: boolean;
  results: AnalysisResponse | null;
  error: string | null;
}