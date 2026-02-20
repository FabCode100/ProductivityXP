import React, { useEffect, useState } from 'react';
import client from '../../api/client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function WeeklyStatsCard() {
    const [stats, setStats] = useState([]);
    const [summary, setSummary] = useState(null);

    useEffect(() => {
        client.get('/stats/weekly?weeks=8').then(({ data }) => setStats(data.stats));
        client.get('/stats/summary').then(({ data }) => setSummary(data.summary));
    }, []);

    return (
        <div className="page">
            <h2>📊 Weekly Stats</h2>

            {summary && (
                <div className="summary-cards">
                    <div className="stat-card">
                        <span className="stat-card__value">{summary.total_tasks_completed}</span>
                        <span className="stat-card__label">Total Tasks Done</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-card__value">{Number(summary.total_xp_earned ?? 0).toLocaleString()}</span>
                        <span className="stat-card__label">Total XP Earned</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-card__value">{summary.best_week_tasks}</span>
                        <span className="stat-card__label">Best Week (tasks)</span>
                    </div>
                </div>
            )}

            <h3>XP per Week</h3>
            <ResponsiveContainer width="100%" height={220}>
                <BarChart data={[...stats].reverse()} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                    <XAxis dataKey="week_start" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="xp_earned" fill="#818cf8" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
