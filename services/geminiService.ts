import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAppPlan = async (userPrompt: string): Promise<string> => {
  try {
    const modelId = "gemini-2.5-flash"; // Efficient for text generation and planning
    
    const systemInstruction = `
      You are an expert Senior Full-Stack Architect at BuildCraft Hub. 
      Your goal is to help users plan their applications.
      
      When a user describes an app idea:
      1. Analyze the requirements.
      2. Suggest a modern Tech Stack (e.g., React, Node, Flutter, Firebase).
      3. Create a high-level Project Structure (file tree).
      4. Provide core code snippets for the most critical part of the app.
      5. List 3 key features they should implement first (MVP).
      
      Format your response in clean Markdown. Use code blocks for file trees and code.
      Be encouraging and professional.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7, // Creative but grounded
      }
    });

    return response.text || "I couldn't generate a plan at this time. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "## Error\n\nSomething went wrong connecting to the AI Builder. Please ensure your API key is configured correctly.";
  }
};
