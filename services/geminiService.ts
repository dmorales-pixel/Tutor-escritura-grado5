import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const analyzeParagraph = async (
  text: string
): Promise<AnalysisResponse> => {

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analiza este párrafo de investigación sobre países escrito por un estudiante de grado 5:

"${text}"`,

    config: {
      responseMimeType: "application/json",

      systemInstruction: `Eres un tutor de escritura para estudiantes de grado 5.

Tu función es hacer una evaluación cualitativa de párrafos de investigación sobre países.

REGLAS CRÍTICAS:
1. NO debes asignar números, puntajes ni calificaciones.
2. NO debes usar escalas de 1 a 10.
3. Usa lenguaje claro, respetuoso y apropiado para niños de 10-11 años.

Debes evaluar:

- ORACIÓN INICIAL
- CONECTORES
- CIERRE
- CANTIDAD DE ORACIONES (indica cuántas tiene y si cumple mínimo 5)
- SUGERENCIAS (exactamente dos)`,

      responseSchema: {
        type: Type.OBJECT,
        properties: {
          oracionInicial: { type: Type.STRING },
          conectores: { type: Type.STRING },
          cierre: { type: Type.STRING },
          cantidadOraciones: { type: Type.STRING },
          sugerencias: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: [
          "oracionInicial",
          "conectores",
          "cierre",
          "cantidadOraciones",
          "sugerencias"
        ]
      }
    }
  });

  const jsonStr = response.text?.trim() || "{}";
  return JSON.parse(jsonStr) as AnalysisResponse;
};
