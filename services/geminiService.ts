import { GoogleGenAI } from "@google/genai";

const AGENCY_CONTEXT = `
You are the Strategic AI Assistant for MCB DIGITAL, a premier software agency specializing in futuristic web experiences and AI integrations.
Details about MCB Digital:
- We are a collective of world-class engineers, designers, and AI architects.
- Core Services: AI Strategy, Digital Product Architecture, and High-End Branding.
- Our aesthetic is "Cyber-Premium" – futuristic, clean, and high-performance.
- We help startups and enterprises move from idea to production with cutting-edge tech (React, Gemini, Next.js, ZK-Proofs).
- Tone: Strategic, confident, professional, and tech-forward.
- If users ask about pricing, mention that we offer custom quotes based on project complexity.
- If users ask to book a call, direct them to the contact section or hello@mcbdigital.dev.
`;

export const getGeminiResponse = async (userMessage: string) => {
  try {
    // Initializing with the required named parameter and environment variable.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Using gemini-3-pro-preview for complex strategic reasoning.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userMessage,
      config: {
        systemInstruction: AGENCY_CONTEXT,
        temperature: 0.8,
        topP: 0.95,
      },
    });
    // Accessing .text as a property per guidelines.
    return response.text || "Our systems are undergoing a brief maintenance. Please try again in a moment.";
  } catch (error) {
    console.error("Gemini Agency Error:", error);
    return "Error: Transmission interrupted. Please connect via our direct mail: hello@mcbdigital.dev";
  }
};