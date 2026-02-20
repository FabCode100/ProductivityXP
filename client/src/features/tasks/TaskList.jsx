import React, { useEffect, useState } from 'react';
import { useTaskStore } from './useTaskStore';
import TaskCard from './TaskCard';
import CombatArena from './CombatArena';
import './TaskList.css';

export default function TaskList() {
    const { tasks, fetchTasks, addTask, completeTask, removeTask } = useTaskStore();
    const [form, setForm] = useState({ title: '', priority: 'medium', category: 'work', difficulty: 'MEDIO' });
    const [xpEvent, setXpEvent] = useState(null);
    const [activeCombatTask, setActiveCombatTask] = useState(null);

    useEffect(() => { fetchTasks(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;

        await addTask({
            ...form,
            xp_reward: form.difficulty === 'FACIL' ? 10 : form.difficulty === 'MEDIO' ? 20 : form.difficulty === 'DIFICIL' ? 50 : 100
        });
        setForm({ title: '', priority: 'medium', category: 'work', difficulty: 'MEDIO' });
    };

    const handleComplete = async (taskId, isFlawless = false) => {
        const result = await completeTask(taskId, isFlawless);
        setXpEvent(result);
        setTimeout(() => setXpEvent(null), 3000);
    };

    // --- Grouping Logic ---
    const pendingTasks = tasks.filter(t => t.status !== 'completed');

    // --- Bloodlust Passive Logic ---
    const todayStr = new Date().toDateString();
    const completedTodayCount = tasks.filter(t => t.status === 'completed' && t.completed_at && new Date(t.completed_at).toDateString() === todayStr).length;
    const currentMultiplier = Math.min(1.0 + (completedTodayCount * 0.1), 2.0).toFixed(1);

    // Bosses: DIFICIL or MUITO_DIFICIL
    const bossTasks = pendingTasks.filter(t => t.difficulty === 'DIFICIL' || t.difficulty === 'MUITO_DIFICIL');

    // Daily tasks: FACIL or MEDIO, grouped by category
    const dailyTasks = pendingTasks.filter(t => t.difficulty === 'FACIL' || t.difficulty === 'MEDIO' || !t.difficulty);
    const tasksByCategory = dailyTasks.reduce((acc, task) => {
        const cat = task.category || 'Outro';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(task);
        return acc;
    }, {});

    return (
        <div className="task-list">
            <form className="task-list__form" onSubmit={handleAdd}>
                <input
                    type="text" placeholder="Criar nova tarefa..." value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                />

                <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
                    {['FACIL', 'MEDIO', 'DIFICIL', 'MUITO_DIFICIL'].map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>

                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {['Trabalho', 'Estudo', 'Saúde', 'Pessoal', 'Outro'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <button type="submit">+ Adicionar</button>
            </form>

            {xpEvent && (
                <div className="xp-toast">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', justifyContent: 'center' }}>
                        <span>+{xpEvent.xp_gained} XP</span>
                        {xpEvent.combo_multiplier > 1.0 && (
                            <span style={{ color: '#fb923c', fontWeight: '900', fontSize: '1.1rem', textShadow: '0 0 10px rgba(251,146,60,0.8)', animation: 'bossPulse 1.5s infinite' }}>
                                🔥 Combo x{xpEvent.combo_multiplier.toFixed(1)}!
                            </span>
                        )}
                        {xpEvent.is_flawless && (
                            <span style={{ color: '#a855f7', fontWeight: '900', fontSize: '1.1rem', textShadow: '0 0 10px rgba(168,85,247,0.8)' }}>
                                ⚔️ Foco Perfeito!
                            </span>
                        )}
                    </div>
                    {xpEvent.leveled_up && <div style={{ marginTop: '0.3rem' }}>🎉 Level Up! → Lv.{xpEvent.new_level}</div>}
                </div>
            )}

            {/* --- Render Combat Arena or Quest Board --- */}
            {activeCombatTask ? (
                <div className="combat-arena-wrapper">
                    <CombatArena
                        task={activeCombatTask}
                        onComplete={(id) => {
                            handleComplete(id, true); // True implies it was completed within Combat Arena (Flawless potentially)
                            setActiveCombatTask(null);
                        }}
                        onFlee={() => setActiveCombatTask(null)}
                    />
                </div>
            ) : (
                <div className="task-list__board">
                    {/* Active Buffs / Passives */}
                    <div className="active-buffs-container" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                        <div className="buff-card bloodlust-buff" style={{ flex: 1, background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(249, 115, 22, 0.05) 100%)', border: '1px solid rgba(220, 38, 38, 0.3)', borderRadius: '12px', padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
                            <div style={{ fontSize: '2.5rem', animation: 'bossPulse 2s infinite' }}>🔥</div>
                            <div>
                                <h4 style={{ color: '#fca5a5', margin: 0, fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Bloodlust Diário Ativo</h4>
                                <p style={{ margin: '0.3rem 0 0', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                    Multiplicador atual: <strong style={{ color: '#fb923c', fontSize: '1.1rem' }}>x{currentMultiplier}</strong>
                                    <span style={{ opacity: 0.7 }}> ({completedTodayCount}/10 abates hoje)</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Boss Section */}
                    {bossTasks.length > 0 && (
                        <div className="task-board-section boss-section">
                            <h4 className="section-title boss-title">💥 Ameaças Iminentes (Chefões)</h4>
                            {bossTasks.map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    isBoss={true}
                                    onComplete={() => handleComplete(task.id)}
                                    onDelete={() => removeTask(task.id)}
                                    onCombatStart={() => setActiveCombatTask(task)}
                                />
                            ))}
                        </div>
                    )}

                    {/* Categorized Daily Tasks */}
                    {Object.keys(tasksByCategory).length > 0 && (
                        <div className="task-board-section daily-section">
                            <h4 className="section-title">📜 Missões Diárias</h4>

                            <div className="daily-categories-grid">
                                {Object.entries(tasksByCategory).map(([category, catTasks]) => (
                                    <div key={category} className="category-group">
                                        <h5 className="category-header">
                                            <span className={`category-dot dot-${category.toLowerCase()}`}></span>
                                            {category}
                                        </h5>
                                        <div className="category-items">
                                            {catTasks.map((task) => (
                                                <TaskCard
                                                    key={task.id}
                                                    task={task}
                                                    onComplete={() => handleComplete(task.id)}
                                                    onDelete={() => removeTask(task.id)}
                                                    onCombatStart={() => setActiveCombatTask(task)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {pendingTasks.length === 0 && (
                        <div className="empty-board">
                            <p>O Quadro de Missões está vazio. Você derrotou todos os inimigos! 🛡️</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
