import React, { useState } from 'react';
import CategoryBadge from '../../components/badges/CategoryBadge';
import DifficultyBadge from '../../components/badges/DifficultyBadge';
import './TaskCard.css';

export default function TaskCard({ task, onComplete, onDelete, onCombatStart, isBoss = false }) {
    const [isCompleting, setIsCompleting] = useState(false);
    const isCompleted = task.status === 'completed';

    const handleComplete = async () => {
        if (isCompleted || isCompleting) return;
        setIsCompleting(true);
        // Dispatch custom event for floating XP animation
        const event = new CustomEvent('xp-gained', { detail: { xp: task.xp_reward } });
        window.dispatchEvent(event);

        setTimeout(() => {
            onComplete();
            setIsCompleting(false);
        }, 400); // Wait for the check animation to finish
    };

    return (
        <div className={`task-card ${isCompleting ? 'task-card--completing' : ''} ${isCompleted ? 'task-card--done' : ''} ${isBoss ? 'task-card--boss' : ''}`}>
            <button
                className={`task-checkbox ${isCompleted || isCompleting ? 'checked' : ''}`}
                onClick={handleComplete}
                disabled={isCompleted || isCompleting}
            >
                {(isCompleted || isCompleting) && <span className="check-icon">✓</span>}
            </button>

            <div className="task-card__body">
                <div className="task-card__header">
                    <p className={`task-card__title ${isCompleted || isCompleting ? 'strikethrough' : ''}`}>
                        {task.title}
                    </p>
                </div>
                <div className="task-card__meta">
                    <CategoryBadge category={task.category} />
                    {task.difficulty && <DifficultyBadge difficulty={task.difficulty} />}
                    <span className="task-xp">+{task.xp_reward} XP</span>
                </div>
            </div>

            <div className="task-card__actions">
                <button className="btn btn--combat" onClick={() => onCombatStart(task)} title="Focar nesta tarefa">⚔️</button>
                <button className="btn btn--delete" onClick={onDelete} title="Abandonar Missão">🗑</button>
            </div>
        </div>
    );
}
