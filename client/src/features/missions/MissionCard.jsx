import React, { useState } from 'react';
import TaskCard from '../tasks/TaskCard';
import CategoryBadge from '../../components/badges/CategoryBadge';
import './MissionCard.css';

export default function MissionCard({ mission, onCompleteTask, onDeleteTask }) {
    const [isExpanded, setIsExpanded] = useState(false);

    if (!mission) return null;

    const totalTasks = mission.tasks?.length || 0;
    const completedTasks = mission.tasks?.filter(t => t.status === 'completed').length || 0;
    const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    const totalXp = mission.tasks?.reduce((acc, t) => acc + (t.xp_reward || 0), 0) || 0;

    return (
        <div className={`mission-card-rpg ${isExpanded ? 'expanded' : ''} ${progressPercent === 100 ? 'completed' : ''}`}>
            {/* Clickable Header */}
            <div className="mission-card-rpg__header" onClick={() => setIsExpanded(!isExpanded)}>
                <div className="mission-card-rpg__content">
                    <div className="mission-card-rpg__top">
                        <h3 className="mission-card-rpg__title">{mission.name}</h3>
                        <CategoryBadge category={mission.category} />
                    </div>

                    <div className="mission-card-rpg__meta">
                        <span className="mission-card-rpg__tasks-count">
                            {completedTasks}/{totalTasks} Tarefas
                        </span>
                        <span className="mission-card-rpg__total-xp">
                            💎 {totalXp} XP Total
                        </span>
                    </div>

                    <div className="mission-card-rpg__progress-track">
                        <div
                            className="mission-card-rpg__progress-fill"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </div>

                <div className="mission-card-rpg__chevron">
                    <span className="chevron-icon">{isExpanded ? '▲' : '▼'}</span>
                </div>
            </div>

            {/* Expandable Task List */}
            {isExpanded && (
                <div className="mission-card-rpg__tasks">
                    {mission.tasks?.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onComplete={() => onCompleteTask(task.id)}
                            onDelete={() => onDeleteTask(task.id)}
                        />
                    ))}
                    {totalTasks === 0 && (
                        <p className="mission-card-rpg__empty">Esta missão não possui inimigos (tarefas).</p>
                    )}
                </div>
            )}
        </div>
    );
}
