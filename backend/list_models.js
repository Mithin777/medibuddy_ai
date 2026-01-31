require("dotenv").config();

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        console.log("--- MODELS START ---");
        if (data.models) {
            data.models.forEach(m => {
                // Only showing name and supported methods to keep it short
                console.log(`${m.name}`);
            });
        } else {
            console.log("NO MODELS FOUND");
            console.log(JSON.stringify(data));
        }
        console.log("--- MODELS END ---");
    } catch (error) {
        console.error("ERROR:", error.message);
    }
}

listModels();
