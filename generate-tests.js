require('dotenv').config();
const fs = require('fs');
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const requirement = fs.readFileSync('requirement.txt', 'utf-8');

async function generateContent() {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: "You are a senior QA Automation Engineer. Generate Playwright JavaScript test cases (positive, negative, and edge cases) for the following requirement:\n" + requirement
  });
  console.log(response.text);
}

generateContent();