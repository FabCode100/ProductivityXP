import React, { useState, useEffect } from 'react';
import './CombatArena.css';
import CategoryBadge from '../../components/badges/CategoryBadge';
import DifficultyBadge from '../../components/badges/DifficultyBadge';

export default function CombatArena({ task, onComplete, onFlee }) {
    const defaultTime = 25 * 60; // 25 minutes default
    const [timeLeft, setTimeLeft] = useState(defaultTime);
    const [isActive, setIsActive] = useState(false);
    const [initialTime, setInitialTime] = useState(defaultTime);

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((time) => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            clearInterval(interval);
            setIsActive(false);
            // Optionally auto-complete or play a sound here
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const handleSetTime = (minutes) => {
        const secs = minutes * 60;
        setTimeLeft(secs);
        setInitialTime(secs);
        setIsActive(false);
    };

    // Calculate health bar percentage (time remaining)
    const healthPercent = Math.max(0, (timeLeft / initialTime) * 100);
    const isBoss = task.difficulty === 'DIFICIL' || task.difficulty === 'MUITO_DIFICIL';

    return (
        <div className={`combat-arena ${isBoss ? 'combat-arena--boss' : ''}`}>
            <div className="arena-header">
                <button className="btn-flee" onClick={onFlee}>🏃‍♂️ Fugir (Voltar)</button>
                <div className="arena-badges">
                    <CategoryBadge category={task.category} />
                    <DifficultyBadge difficulty={task.difficulty} />
                </div>
            </div>

            <div className="arena-monster">
                <div className="monster-avatar">
                    {isBoss ? '👹' : '👾'}
                </div>
                <h2 className="monster-name">{task.title}</h2>
                {task.description && <p className="monster-desc">{task.description}</p>}
                <div className="monster-xp">Recompensa Base: +{task.xp_reward} XP</div>
                <div className="arena-buff" style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '30px', color: '#d8b4fe', fontWeight: 'bold' }}>
                    <span style={{ fontSize: '1.5rem', animation: 'float 3s ease-in-out infinite' }}>⚔️</span>
                    <span>Passiva: Foco Perfeito (+50% XP Bônus)</span>
                </div>
            </div>

            <div className="arena-timer-controls">
                <button onClick={() => handleSetTime(15)}>15m</button>
                <button onClick={() => handleSetTime(25)} className="active">25m</button>
                <button onClick={() => handleSetTime(60)}>60m</button>
            </div>

            <div className="arena-health-bar-container">
                <div className="health-bar-label">
                    <span>Vida do Monstro</span>
                    <span>{formatTime(timeLeft)}</span>
                </div>
                <div className="health-bar-bg">
                    <div
                        className={`health-bar-fill ${healthPercent <= 20 ? 'critical' : ''}`}
                        style={{ width: `${healthPercent}%` }}
                    ></div>
                </div>
            </div>

            <div className="arena-actions">
                <button
                    className={`btn-timer ${isActive ? 'pause' : 'start'}`}
                    onClick={toggleTimer}
                >
                    {isActive ? '⏸ Pausar Batalha' : '▶️ Iniciar Combate'}
                </button>

                <button className="btn-strike" onClick={() => onComplete(task.id)}>
                    🗡️ Golpe Final (Concluir)
                </button>
            </div>
        </div>
    );
}
