require('dotenv').config();
const { testConnection } = require('./infrastructure/ai-client/GeminiAdapter');

async function main() {
    console.log("⚡ [Node.js] Starting Spark Copilot Core...");
    console.log("🤖 [Node.js] Contacting Gemini API...");

    try {
        const aiResponse = await testConnection();
        console.log("==================================================");
        console.log(`🎉 [Gemini Response]: ${aiResponse}`);
        console.log("==================================================");
        console.log("✅ Sub-issue 1.1.3 Successful! Infrastructure layer is ready.");
    } catch (error) {
        console.error("🚨 Critical failure during startup initialization.");
    }
}

main();