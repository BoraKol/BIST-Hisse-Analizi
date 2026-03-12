const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

async function test() {
  const apiKey = process.env.GEMINI_API_KEY;
  const client = new GoogleGenAI({ apiKey });

  const models = ["gemini-2.0-flash", "gemini-1.5-flash"];

  for (const model of models) {
    try {
      console.log(`Testing ${model}...`);
      // Try with v1beta if it's 2.0
      // Actually, let's see if we can pass apiVersion in the call
      const result = await client.models.generateContent({
        model: model,
        contents: [{ role: 'user', parts: [{ text: 'Hello' }] }],
        // If it fails with 404, we'll try to find out why
      });
      console.log(`${model} success!`);
    } catch (err) {
      console.error(`${model} failed:`, err.message);
    }
  }
}

test();
