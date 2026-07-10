const express = require('express');
require('dotenv').config();
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json()); 

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        
        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

        const faqContext = `
        You are a helpful FAQ Assistant for CodeAlpha Internship.
        Keep answers short, clear, and professional.
        User question: ${userMessage}
        `;

        const result = await model.generateContent(faqContext);
        const text = result.response.text();
        
        res.json({ reply: text });
    } catch (error) {
        console.error("Error generating response:", error);
        res.status(500).json({ reply: "Sorry, mere server mein kuch gadbad hai." });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Chatbot server is running on port ${PORT}`);
});
