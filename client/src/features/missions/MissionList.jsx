import React, { useEffect, useState } from 'react';
import { useMissionStore } from './useMissionStore';
import { useTaskStore } from '../tasks/useTaskStore';
import MissionCard from './MissionCard';
import './MissionList.css';

export default function MissionList() {
    const { missions, fetchMissions, loading } = useMissionStore();
    const { completeTask, removeTask } = useTaskStore(); // Reusing task logic
    const [xpEvent, setXpEvent] = useState(null);

    useEffect(() => {
        fetchMissions();
    }, [fetchMissions]);

    const handleCompleteTask = async (taskId) => {
        const result = await completeTask(taskId);
        setXpEvent(result);
        setTimeout(() => setXpEvent(null), 3000);

        // Re-fetch missions to update progress visually
        fetchMissions();
    };

    const handleDeleteTask = async (taskId) => {
        await removeTask(taskId);
        fetchMissions();
    };

    if (loading && missions.length === 0) return <div className="loading- Missions">🔮 Buscando suas Missões...</div>;

    if (missions.length === 0) return null;

    return (
        <div className="mission-list">

            {xpEvent && (
                <div className="xp-toast">
                    +{xpEvent.xp_gained} XP {xpEvent.leveled_up && `🎉 Level Up! → Lv.${xpEvent.new_level}`}
                </div>
            )}

            <h3>⚔️ Suas Missões Gamificadas</h3>
            <div className="mission-list__grid">
                {missions.map(mission => (
                    <MissionCard
                        key={mission.id}
                        mission={mission}
                        onCompleteTask={handleCompleteTask}
                        onDeleteTask={handleDeleteTask}
                    />
                ))}
            </div>
        </div>
    );
}
