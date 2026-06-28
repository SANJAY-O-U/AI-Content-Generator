import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the base SDK globally
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default async function generateContent(prompt) {
  // 🧠 Moving this inside the function ensures process.env is 100% loaded when called,
  // and updates the string to the supported Gemini 2.5 Flash model tier.
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const result = await model.generateContent(prompt);
  return result.response.text();
}

// 🔍 DIAGNOSTIC LOGS
console.log("--- Gemini Auth Check ---");
console.log("Is process.env.GEMINI_API_KEY defined?:", process.env.GEMINI_API_KEY ? "Yes" : "No");
if (process.env.GEMINI_API_KEY) {
  console.log("Key starts with:", process.env.GEMINI_API_KEY.substring(0, 5));
  console.log("Key length:", process.env.GEMINI_API_KEY.length);
}
console.log("-------------------------");
