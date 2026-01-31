require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testGemini() {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log("Checking API Key...");
    if (!apiKey) {
        console.error("❌ GEMINI_API_KEY is missing in .env file");
        return;
    }
    console.log("✅ API Key found: " + apiKey.substring(0, 4) + "****");

    const genAI = new GoogleGenerativeAI(apiKey);

    const modelsToTry = ["gemini-1.5-flash", "gemini-pro", "gemini-1.5-pro-latest"];

    for (const modelName of modelsToTry) {
        console.log(`\nTesting model: ${modelName}...`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Say hello");
            const text = result.response.text();
            console.log(`✅ Success with ${modelName}:`, text);
            return; // Exit on first success
        } catch (error) {
            console.error(`❌ Failed with ${modelName}: ${error.message}`);
            if (error.status) console.error(`Status Code: ${error.status}`);
        }
    }
}

testGemini();
