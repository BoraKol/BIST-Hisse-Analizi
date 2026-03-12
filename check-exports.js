const genai = require('@google/genai');
console.log('Keys of @google/genai:', Object.keys(genai));
if (genai.GoogleGenAI) console.log('GoogleGenAI exists');
if (genai.createClient) console.log('createClient exists');
if (genai.Client) console.log('Client exists');
