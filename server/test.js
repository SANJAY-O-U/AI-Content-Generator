import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  vertexai: false,
});

const res = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: "Say hello",
});

console.log(res.text);