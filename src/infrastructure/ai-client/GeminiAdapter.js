const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function testConnection() {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash',
            contents: 'Say the word "Spark-Connected" if you can read this message clearly.',
        });

        return response.text.trim();
    } catch (error) {
        console.error("❌ Error in GeminiAdapter:", error.message);
        throw error;
    }
}

module.exports = {
    testConnection
};