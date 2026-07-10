const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Frontend UI server karna
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Gemini API ka setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Advanced Translation API Route
app.post('/api/translate', async (req, res) => {
    try {
        const textToTranslate = req.body.text;
        const sourceLang = req.body.sourceLanguage;
        const targetLang = req.body.targetLanguage;

        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

        // AI Prompt jisme 'From' aur 'To' dono languages hain
        let prompt = `You are a highly accurate language translator. Translate the following text from ${sourceLang} to ${targetLang}. Return ONLY the translated text without any extra explanation, quotes, or notes. Text: "${textToTranslate}"`;

        const result = await model.generateContent(prompt);
        const translatedText = result.response.text();

        res.json({ translatedText: translatedText.trim() });
    } catch (error) {
        console.error("Translation error:", error);
        res.status(500).json({ translatedText: "Sorry, server error aayi hai." });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Advanced Translator running on port ${PORT}`);
});
