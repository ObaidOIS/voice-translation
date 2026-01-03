import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { OpenAI } from 'openai/client.js';
import { Origami } from 'lucide-react';
import { time } from 'console';


const app = express();
app.use(cors());


const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: ["http://localhost:5173"],
        methods: ["GET", "POST"],
    },
    });

const PORT = process.env.PORT || 3001;


const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';
const TRANSLATION_MODEL = 'google/gemma-3-27b-it:free';


let openai = null;

if (OPENROUTER_API_KEY) {
    openai =  new OpenAI({
        apiKey: OPENROUTER_API_KEY,
        baseURL: 'https://openrouter.ai/api/v1',
    });
    console.log('OpenRouter API key found. OpenAI client initialized.');

}else {
    console.warn('OpenRouter API key not found. Please set the OPENROUTER_API_KEY environment variable.');
}


function getMockTranslation(text, targetLanguage) {
    const mockTranslations = {
        spanish: { 'Hello': 'Hola', 'How are you?': '¿Cómo estás?' },
        french: { 'Hello': 'Bonjour', 'How are you?': 'Comment ça va?' },
        german: { 'Hello': 'Hallo', 'How are you?': 'Wie geht es dir?' },
    }
    const langMap = mockTranslations[targetLanguage] || {};
    const lowerText = text.toLowerCase().trim();

    return langMap[lowerText] || `(mock Translated) (${targetLanguage}): ${text}`;
}


async function translateWithOpenRouter(text, targetLanguage) {
    if (!openai) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return getMockTranslation(text, targetLanguage);
    }

    try {
        const response = await openai.chat.completions.create({
            model: TRANSLATION_MODEL,
            messages: [
                { 
                    role: 'system', 
                    content: `you are a professional translator. translate the following text to ${targetLanguage} language. only respond with the translatio, nothing else. Do not add any additional explanations or additional text.`
                },
                { 
                    role: 'user',
                    content: text
                }
            ],
            max_tokens: 1000,
            temperature: 0.3,
        });

        const tranlatedText = response.choices[0]?.message?.content?.trim();
        return tranlatedText || getMockTranslation(text, targetLanguage);
    } catch (error) {
        console.error('Error during translation with OpenRouter:', error.message);
        return getMockTranslation(text, targetLanguage);
    }
}


io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);
    
    socket.on('translate', async ({text, targetLanguage, requestId }) => {
        console.log(`Received translate request: ${text} to ${targetLanguage}`);

        try {

            socket.emit('translation_processing', { requestId });

            const translatedText = await translateWithOpenRouter(text, targetLanguage);
            
            socket.emit('translation_result', { 
                requestId,
                OriginalText: text,
                translatedText,
                timestamp: new Date().toISOString(), 
            });

            console.log(`Translation completed: ${text} to ${targetLanguage}`);
        } catch (error) {
            console.error('Error during translation:', error);
            socket.emit('translation_error', { 
                requestId,
                error: 'Translation failed. Please try again later.' 
            });
        }
    });


    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});


httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


