import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

// Create an instance of the Google Gemini API client.
// Get a free API key at https://aistudio.google.com/app/apikey
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Create an instance of express
const app = express();

// Add middleware
app.use(express.json());
app.use(cors());

const ROUTES = ['/', '/api'];

// Health-check route
app.get(ROUTES, async (req, res) => {
  res.status(200).send({
    message: 'Hello from ChatterBot!',
  });
});

// Make a request to the Gemini API
app.post(ROUTES, async (req, res) => {
  try {
    const prompt = req.body.prompt;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    });

    res.status(200).send({
      message: response.text,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send(error?.message || 'Something went wrong');
  }
});

// Start a listening server only for local dev
const isServerless =
  process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME;

if (!isServerless) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
