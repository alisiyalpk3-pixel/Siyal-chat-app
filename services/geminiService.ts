
import { GoogleGenAI, Chat } from "@google/genai";

let chat: Chat | null = null;

export const initializeChat = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: 'You are a friendly and helpful AI assistant. Your responses should be informative, concise, and engaging. Format your responses using markdown where appropriate.',
    },
  });
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chat) {
    initializeChat();
  }
  
  try {
    if (chat) {
      const response = await chat.sendMessage({ message });
      return response.text;
    }
    throw new Error("Chat not initialized");
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Sorry, I encountered an error. Please try again.";
  }
};
