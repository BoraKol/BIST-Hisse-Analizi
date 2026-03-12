const { GoogleGenAI } = require('@google/genai');
const apiKey = process.env.GEMINI_API_KEY || 'dummy';
const client = new GoogleGenAI({ apiKey });
console.log('client keys:', Object.keys(client));
console.log('client.models keys:', client.models ? Object.keys(client.models) : 'no models');
// console.log('client.models.generateContent:', typeof client.models.generateContent);
