require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

async function testGenAI() {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log("Checking API Key for @google/genai...");
    if (!apiKey) {
        console.error("❌ GEMINI_API_KEY is missing");
        return;
    }

    const ai = new GoogleGenAI({ apiKey: apiKey });

    console.log("Testing with @google/genai (gemini-1.5-flash)...");
    try {
        const response = await ai.models.generateContent({
            model: "gemini-1.5-flash",
            contents: "Say hello",
        });
        console.log("✅ Success:", response.text);
    } catch (error) {
        console.error("❌ Failed:", error.message);
        if (error.response) {
            console.error("Response status:", error.response.status);
        }
    }
}

testGenAI();
