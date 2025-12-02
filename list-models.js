const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
        console.error("API Key is missing");
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    try {
        // Note: listModels is not directly available on the genAI instance in some versions, 
        // but let's try to use the model manager if available or just try a known model.
        // Actually, the SDK doesn't have a simple listModels method exposed on the main class easily in all versions.
        // But we can try to use the REST API directly to list models to be sure.

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (!response.ok) {
            console.error("Failed to list models:", response.status, response.statusText);
            const text = await response.text();
            console.error(text);
            return;
        }
        const data = await response.json();
        console.log("Available Models:");
        data.models.forEach(m => console.log(m.name));
    } catch (error) {
        console.error("Error listing models:", error);
    }
}

// Load env vars manually for this script
const fs = require('fs');
const path = require('path');
const envPath = path.resolve(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
    const envConfig = require('dotenv').parse(fs.readFileSync(envPath));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

listModels();
