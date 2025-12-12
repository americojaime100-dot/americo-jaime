import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Helper to check for API Key presence
const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.error("API Key not found in environment");
    return "";
  }
  return key;
};

// 1. Generate Text Scripts / Ideas
export const generateScriptInfo = async (prompt: string, type: 'video' | 'thumbnail' | 'character'): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    const modelName = 'gemini-2.5-flash'; // Good for text tasks
    
    const systemInstruction = `Você é um diretor criativo especialista do Tropa Digital Studio. 
    Você é especialista em criar conteúdo viral para YouTube, TikTok e Instagram no Brasil.
    Responda APENAS em Português do Brasil.
    Gere apenas o conteúdo solicitado, sem conversas desnecessárias.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "Não foi possível gerar o roteiro.";
  } catch (error) {
    console.error("Error generating script:", error);
    return "Erro ao conectar com a IA. Verifique sua chave API.";
  }
};

// 2. Generate Images (Thumbnails, Characters, Assets)
export const generateImageAssets = async (prompt: string, aspectRatio: string = "16:9"): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    // Using pro image preview for high quality assets
    const modelName = 'gemini-3-pro-image-preview'; 
    
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio as any, 
          imageSize: "1K"
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

// 3. Generate Video (Veo)
// Note: Requires user-selected API key via window.aistudio for paid features usually, 
// but we will use the process.env key if available for this demo structure.
export const generateVeoVideo = async (prompt: string, aspectRatio: '16:9' | '9:16'): Promise<string | null> => {
  try {
    // Check for window.aistudio logic if we were in a strict browser-only no-env environment,
    // but here we use the provided structure.
    
    // We recreate the client to ensure fresh state
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    });

    // Polling for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10s
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (videoUri) {
      // Return the URI directly - in a real app you might need to fetch with key appended to proxy
      // For this demo, we assume the URI is accessible or we fetch blob
      const videoUrlWithKey = `${videoUri}&key=${getApiKey()}`;
      return videoUrlWithKey;
    }
    
    return null;
  } catch (error) {
    console.error("Error generating video:", error);
    throw error;
  }
};

// 4. Character Rigging helper (Simulation via Text to JSON)
export const generateCharacterProfile = async (description: string) => {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    const prompt = `Crie um perfil JSON para um personagem 3D baseado em: "${description}".
    Inclua: name (nome), age (idade), personality (personalidade), voiceType (tipo de voz: calma, enérgica, grave), e 3 signature poses (poses de assinatura).
    Retorne APENAS JSON válido.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    
    const text = response.text || "{}";
    try {
        const jsonBlock = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(jsonBlock);
    } catch (e) {
        return { name: "Desconhecido", error: "Falha ao analisar dados do personagem" };
    }
}