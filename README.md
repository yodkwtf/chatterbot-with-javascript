# ChatterBot - An AI Powered Chat Bot

This AI-powered chat bot is built with Google's Gemini API and uses HTML, CSS, and Javascript for the frontend and a Node & Express server for the backend to provide a conversational interface for users. It is designed to understand natural language and respond in a meaningful way. The chat bot can be used to answer questions, provide information, and even complete tasks. It is powered by machine learning algorithms that allow it to learn from its interactions with users and become more intelligent over time. The chat bot also has an intuitive user interface that makes it easy for users to interact with it. With its powerful AI capabilities, this chat bot can help make conversations more efficient and enjoyable.

> In fact, most of the above description has been written by the app itself.

## Live Preview

[ChatterBot - Live Demo](https://chatterbot-dk.netlify.app/)

[ChatterBot Server](https://chatterbot-dk.onrender.com)

## Key Components

- HTML, CSS, and Vanilla Javascript
- Node.js and Express.js
- DOM Manipulation
- Google Gemini API
- HTTP Requests (GET and POST) and Response

## Run Locally

### 1. Get a free API key

Create a free Google Gemini API key at [Google AI Studio](https://aistudio.google.com/app/apikey).
The free tier does not expire and needs only a Google account.

### 2. Start the server

```bash
cd server
npm install
# open .env and paste your key into GEMINI_API_KEY
npm run server   # or: npm start
```

The server runs on http://localhost:5000

### 3. Start the client

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). The client talks to the
local server by default; set `VITE_SERVER_URL` to override it in production.

## Preview

![ChatterBot](./demo.gif)
