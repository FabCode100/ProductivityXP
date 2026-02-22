import axios from 'axios';
import { useAuthStore } from '../features/auth/useAuthStore';

const API_URL = import.meta.env.VITE_API_URL;

const client = axios.create({
    baseURL: `${API_URL}/api`,
    withCredentials: true,
});

// Attach access token to every request
client.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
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
                const { data } = await axios.post(
                    `${API_URL}/api/auth/refresh`,
                    { refreshToken }
                );

                useAuthStore.getState().setTokens(data.accessToken, refreshToken);

                original.headers.Authorization = `Bearer ${data.accessToken}`;

                return client(original);
            } catch (error) {
                useAuthStore.getState().logout();
            }
        }

        return Promise.reject(err);
    }
);

export default client;
