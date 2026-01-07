
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the Sinotek LLC Virtual Assistant. Sinotek LLC is a premier oil storage and logistics facility located in Texas.
Key facts:
- Locations: Houston (Main Hub), Corpus Christi (Marine Terminal), and Midland (Permian Logistics).
- Total Capacity: 5.2 Million Barrels.
- Services: Crude oil storage, refined product blending, pipeline injection, marine loading/unloading.
- Values: Safety First (1,250+ days without LTI), Environmental Stewardship, Operational Excellence.
- Connectivity: Direct access to Colonial and Magellan pipelines.
- Deepwater access: 45ft draft at Corpus Christi berth.

Always be professional, concise, and prioritize safety information. If you don't know an answer, direct the user to sales@sinotek-storage.com.
`;

export async function getChatResponse(userMessage: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request at the moment. Please try again later.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to Sinotek AI systems. Please contact our main desk.";
  }
}
