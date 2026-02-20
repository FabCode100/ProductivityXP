import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../auth/useAuthStore';
import { useTaskStore } from '../tasks/useTaskStore';
import MissionList from '../missions/MissionList';
import TaskList from '../tasks/TaskList';
import XPBar from '../xp/XPBar';
import LevelBadge from '../xp/LevelBadge';
import SeasonBanner from '../seasons/SeasonBanner';
import Navbar from '../../components/Navbar';

export default function DashboardPage() {
    const { user } = useAuthStore();
    const { tasks, fetchTasks } = useTaskStore();
    const [dailyObjective, setDailyObjective] = useState(localStorage.getItem('dailyObjective') || '');

    useEffect(() => {
        localStorage.setItem('dailyObjective', dailyObjective);
    }, [dailyObjective]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const pending = tasks.filter((t) => t.status === 'pending').length;
    const done = tasks.filter((t) => t.status === 'completed').length;

    return (
        <div className="layout">
            <Navbar />
            <main className="dashboard">
                <div className="dashboard__header">
                    <LevelBadge level={user?.current_level ?? 1} />
                    <h2>Hey, {user?.username}! 👋</h2>
                    <XPBar totalXp={user?.total_xp ?? 0} level={user?.current_level ?? 1} />
                </div>

                <div className="daily-objective-banner" style={{ margin: '1.5rem 0', padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius)', borderLeft: '4px solid var(--accent)', boxShadow: 'var(--shadow)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', right: '-20px', top: '-10px', fontSize: '6rem', opacity: 0.05, pointerEvents: 'none' }}>🎯</div>
                    <h3 style={{ marginBottom: '0.8rem', fontSize: '1.1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '800' }}>🎯 Foco Principal de Hoje</h3>
                    <input
                        type="text"
                        value={dailyObjective}
                        onChange={(e) => setDailyObjective(e.target.value)}
                        placeholder="O que vai te fazer dormir com sentimento de dever cumprido hoje?"
                        style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '2px solid rgba(255,255,255,0.1)', color: 'var(--text)', fontSize: '1.25rem', padding: '0.5rem 0', fontWeight: 'bold', outline: 'none', transition: 'border-color 0.3s' }}
                        onFocus={(e) => e.target.style.borderBottom = '2px solid var(--accent)'}
                        onBlur={(e) => e.target.style.borderBottom = '2px solid rgba(255,255,255,0.1)'}
                    />
                </div>

                <SeasonBanner />

                <div className="action-banners" style={{ marginBottom: '2rem', textAlign: 'center' }}>
                    <Link to="/ai-generator" className="btn-primary" style={{ animation: 'pulseGlow 2s infinite', textDecoration: 'none', padding: '0.8rem 1.5rem', borderRadius: '8px', display: 'inline-block', background: 'linear-gradient(135deg, var(--accent), #c084fc)', color: 'white', fontWeight: 'bold' }}>
                        🔮 Portal das Missões (AI Generator)
                    </Link>
                </div>

                <div className="dashboard__stats">
                    <div className="stat-card" style={{ borderTop: '3px solid var(--cat-trabalho)' }}>
                        <span className="stat-card__value">{pending}</span>
                        <span className="stat-card__label">Inimigos Vivos</span>
                    </div>
                    <div className="stat-card" style={{ borderTop: '3px solid var(--cat-saude)' }}>
                        <span className="stat-card__value">{done}</span>
                        <span className="stat-card__label">Derrotados Hoje</span>
                    </div>
                    <div className="stat-card" style={{ borderTop: '3px solid var(--cat-pessoal)' }}>
                        <span className="stat-card__value">{user?.current_streak ?? 0}</span>
                        <span className="stat-card__label">Dias em Sequência 🔥</span>
                    </div>
                </div>
                <MissionList />

                <div className="task-section" style={{ marginTop: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem', fontWeight: 800 }}>📌 Tarefas Avulsas</h3>
                    <TaskList />
                </div>
            </main>
        </div>
    );
}
