const { GoogleGenAI, Type } = require('@google/genai');
const pool = require('../../config/db');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateMissions(userId, objective) {
    const prompt = `
Você é um assistente de produtividade gamificado.
O usuário tem o seguinte objetivo: "${objective}".

A partir desse objetivo, sua tarefa é:
- Criar até 5 missões.
- Cada missão pode ter até 5 tarefas.
- As tarefas devem ser mensuráveis e claras.
- Definir uma dificuldade para cada tarefa, escolhendo APENAS entre os valores: "FACIL", "MEDIO", "DIFICIL", "MUITO_DIFICIL".
- Definir uma recompensa em XP(experiência) coerente com a dificuldade para cada tarefa(ex: FACIL = 10, MEDIO = 20, DIFICIL = 50, MUITO_DIFICIL = 100).
- Cada missão deve ter uma categoria associada, escolhendo entre: "Trabalho", "Estudo", "Saúde", "Pessoal", "Outro".
`;

    const schema = {
        type: Type.OBJECT,
        properties: {
            missions: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        category: { type: Type.STRING },
                        tasks: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    difficulty: { type: Type.STRING },
                                    xp: { type: Type.INTEGER }
                                },
                                required: ["name", "difficulty", "xp"]
                            }
                        }
                    },
                    required: ["name", "category", "tasks"]
                }
            }
        },
        required: ["missions"]
    };

    let aiResponse;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
                temperature: 0.7,
            }
        });

        const text = response.text;
        aiResponse = JSON.parse(text);
    } catch (err) {
        console.error('Erro ao chamar Gemini:', err);
        throw new Error('Falha ao gerar missões com o Ai (Gemini)');
    }

    if (!aiResponse.missions || !Array.isArray(aiResponse.missions)) {
        throw new Error('Formato de resposta inválido da IA');
    }

    const { missions } = aiResponse;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const createdMissions = [];

        for (const m of missions) {
            let categoryId = null;

            const catRes = await client.query(
                "SELECT id FROM categories WHERE name = $1",
                [m.category || "Outro"]
            );

            if (catRes.rows.length > 0) {
                categoryId = catRes.rows[0].id;
            }

            const missionRes = await client.query(
                `INSERT INTO missions(user_id, category_id, name, objective)
VALUES($1, $2, $3, $4) RETURNING * `,
                [userId, categoryId, m.name, objective]
            );

            const missionRow = missionRes.rows[0];
            const createdTasks = [];

            for (const t of m.tasks) {
                const taskRes = await client.query(
                    `INSERT INTO tasks
    (user_id, mission_id, title, difficulty, xp_reward, category)
VALUES($1, $2, $3, $4, $5, $6) RETURNING * `,
                    [
                        userId,
                        missionRow.id,
                        t.name,
                        t.difficulty || "MEDIO",
                        t.xp || 20,
                        "other",
                    ]
                );

                createdTasks.push(taskRes.rows[0]);
            }

            createdMissions.push({
                ...missionRow,
                tasks: createdTasks,
            });
        }

        await client.query("COMMIT");
        return createdMissions;
    } catch (err) {
        await client.query("ROLLBACK");
        console.error("Erro na transação:", err);
        throw new Error("Falha ao salvar as missões no banco");
    } finally {
        client.release();
    }
}

module.exports = { generateMissions };
