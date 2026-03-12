const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

async function test() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('API Key exists:', !!apiKey);
    
    const genAI = new GoogleGenAI(apiKey);
    console.log('genAI keys:', Object.keys(genAI));
    console.log('Prototypes:', Object.getPrototypeOf(genAI));
    
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log('Model acquired successfully');
    
    const result = await model.generateContent("Say hello");
    console.log('Response:', result.response.text());
  } catch (err) {
    console.error('Gemini test failed:', err);
  }
}

test();
