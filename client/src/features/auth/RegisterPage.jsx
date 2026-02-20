import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from './useAuthStore';
import client from '../../api/client';

export default function RegisterPage() {
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState(null);
    const setAuth = useAuthStore((s) => s.setAuth);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const { data } = await client.post('/auth/register', form);
            setAuth(data.user, data.accessToken, data.refreshToken);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Join the grind 🏆</h1>
                {error && <p className="error">{error}</p>}
                <input
                    type="text" placeholder="Username" value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })} required
                />
                <input
                    type="email" placeholder="Email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })} required
                />
                <input
                    type="password" placeholder="Password (min 8 chars)" value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8}
                />
                <button type="submit">Create Account</button>
                <p>Already have an account? <Link to="/login">Login</Link></p>
            </form>
        </div>
    );
}
