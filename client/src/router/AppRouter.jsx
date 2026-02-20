import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../features/auth/useAuthStore';

import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';
import DashboardPage from '../features/dashboard/DashboardPage';
import TaskList from '../features/tasks/TaskList';
import LeaderboardPage from '../features/rankings/LeaderboardPage';
import WeeklyStatsCard from '../features/stats/WeeklyStatsCard';
import AiGeneratorPage from '../features/ai-generator/AiGeneratorPage';
import FloatingXP from '../features/gamification/FloatingXP';

function RequireAuth({ children }) {
    const accessToken = useAuthStore((s) => s.accessToken);
    return accessToken ? children : <Navigate to="/login" replace />;
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <FloatingXP />
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route path="/" element={<RequireAuth><DashboardPage /></RequireAuth>} />
                <Route path="/tasks" element={<RequireAuth><TaskList /></RequireAuth>} />
                <Route path="/rankings" element={<RequireAuth><LeaderboardPage /></RequireAuth>} />
                <Route path="/stats" element={<RequireAuth><WeeklyStatsCard /></RequireAuth>} />
                <Route path="/ai-generator" element={<RequireAuth><AiGeneratorPage /></RequireAuth>} />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
