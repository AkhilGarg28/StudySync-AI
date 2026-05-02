require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

async function main() {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is missing');
    }

    console.log("Testing Gemini API model:", model);
    const response = await ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: 'Reply with exactly: AI OK' }] }],
    });
    console.log("SUCCESS!");
    console.log("Response:", typeof response.text === 'function' ? response.text() : response.text);
  } catch (error) {
    console.error("FAILED!");
    console.error(error.message);
  }
}

main();
