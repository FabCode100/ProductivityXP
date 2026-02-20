import React, { useState } from 'react';
import client from '../../api/client';
import { useNavigate } from 'react-router-dom';
import './AiGenerator.css'; // We will create this next for better styling

export default function AiGeneratorPage() {
    const [objective, setObjective] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [resultMissions, setResultMissions] = useState(null);
    const navigate = useNavigate();

    const handleGenerate = async (e) => {
        e.preventDefault();
        setError('');
        setResultMissions(null);

        if (!objective.trim()) {
            setError('Por favor, informe um objetivo.');
            return;
        }

        setLoading(true);
        try {
            const res = await client.post('/ai/generate-missions', { objective });
            setResultMissions(res.data.missions); // this is the array of created missions
        } catch (err) {
            console.error('API Error:', err);
            setError(err.response?.data?.error || 'Erro ao gerar missões. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = () => {
        // Since the backend already saved it to the database inside the ai.service,
        // "Salvar no sistema" can just be a redirect to the dashboard or tasks list
        // where it will be fetched natively.
        navigate('/');
    };

    return (
        <div className="ai-generator-page">
            <header className="page-header">
                <h1>AI Mission Generator 🤖</h1>
                <p>Transforme seus grandes objetivos em missões e tarefas gamificadas.</p>
            </header>

            <main className="ai-content">
                <section className="form-section">
                    <form onSubmit={handleGenerate}>
                        <div className="form-group">
                            <label htmlFor="objective">Qual é o seu objetivo?</label>
                            <textarea
                                id="objective"
                                value={objective}
                                onChange={(e) => setObjective(e.target.value)}
                                placeholder="Ex: Quero passar em concurso público em 6 meses..."
                                rows={4}
                                disabled={loading}
                            />
                        </div>
                        {error && <div className="error-message">{error}</div>}
                        <button type="submit" className="btn-primary generate-btn" disabled={loading}>
                            {loading ? (
                                <span className="spinner">Gerando...⏳</span>
                            ) : (
                                "Gerar Missões 🚀"
                            )}
                        </button>
                    </form>
                </section>

                {resultMissions && (
                    <section className="results-section fade-in">
                        <h2>Missões Geradas com Sucesso! 🎉</h2>
                        <div className="missions-grid">
                            {resultMissions.map(mission => (
                                <div key={mission.id} className="mission-card">
                                    <div className="mission-header">
                                        <h3>{mission.name}</h3>
                                        {mission.category && <span className="badge category-badge">{mission.category}</span>}
                                    </div>
                                    <ul className="task-list">
                                        {mission.tasks.map(task => (
                                            <li key={task.id} className="task-item">
                                                <div className="task-info">
                                                    <span className="task-title">{task.title}</span>
                                                    <div className="task-meta">
                                                        <span className={`badge diff-${task.difficulty.toLowerCase()}`}>
                                                            {task.difficulty.replace('_', ' ')}
                                                        </span>
                                                        <span className="badge xp-badge">+{task.xp_reward} XP</span>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="actions">
                            <button onClick={handleSave} className="btn-success">
                                Ir para o Dashboard
                            </button>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}
