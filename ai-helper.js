require('dotenv').config();
const fs = require('fs');
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const errorLog = fs.readFileSync('error.txt', 'utf-8');

async function analyzeError() {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: "You are a Senior QA Automation Engineer. Analyze this Playwright error log and give the root cause and exact fix:\n" + errorLog
  });
  console.log(response.text);
}

analyzeError();