import axios from 'axios';
import { useAuthStore } from '../features/auth/useAuthStore';

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Attach access token to every request
client.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// On 401, try to refresh the token once
client.interceptors.response.use(
    (res) => res,
    async (err) => {
        const original = err.config;
        if (err.response?.status === 401 && !original._retry) {
            original._retry = true;
            const refreshToken = useAuthStore.getState().refreshToken;
            try {
                const { data } = await axios.post(`${import.meta.env.VITE_API_URL || '/api'}/auth/refresh`, { refreshToken });
                useAuthStore.getState().setTokens(data.accessToken, refreshToken);
                original.headers.Authorization = `Bearer ${data.accessToken}`;
                return client(original);
            } catch {
                useAuthStore.getState().logout();
            }
        }
        return Promise.reject(err);
    }
);

export default client;
