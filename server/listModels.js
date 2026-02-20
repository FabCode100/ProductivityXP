require('dotenv').config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
    try {
        console.log("Modelos disponíveis:\n");

        const models = await ai.models.list();

        for await (const model of models) { // <-- AQUI está a diferença
            console.log("Nome:", model.name);
            console.log("Métodos suportados:", model.supportedGenerationMethods);
            console.log("-----------------------------");
        }

    } catch (err) {
        console.error("Erro ao listar modelos:", err);
    }
}

main();
