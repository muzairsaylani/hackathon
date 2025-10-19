import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Example function to analyze a report
export const analyzeReport = async (req, res) => {
  try {
    const { reportText } = req.body;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
    const prompt = `
      Explain this medical report in simple English and Roman Urdu:
      ${reportText}
      Also include 3–5 questions to ask a doctor and any relevant food or lifestyle suggestions.
    `;

    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    res.json({ summary });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ message: "Error processing with Gemini" });
  }
};
