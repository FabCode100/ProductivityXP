import { create } from 'zustand';
import client from '../../api/client';

export const useTaskStore = create((set, get) => ({
    tasks: [],
    loading: false,

    fetchTasks: async (filters = {}) => {
        set({ loading: true });
        const params = new URLSearchParams(filters).toString();
        const { data } = await client.get(`/tasks?${params}`);
        set({ tasks: data.tasks, loading: false });
    },

    addTask: async (payload) => {
        const { data } = await client.post('/tasks', payload);
        set((s) => ({ tasks: [data.task, ...s.tasks] }));
        return data.task;
    },

    completeTask: async (taskId, isFlawless = false) => {
        const { data } = await client.post(`/tasks/${taskId}/complete`, { isFlawless });
        set((s) => ({
            tasks: s.tasks.map((t) =>
                t.id === taskId ? { ...t, status: 'completed' } : t
            ),
        }));
        return data; // { xp_gained, base_xp, combo_multiplier, is_flawless, ... }
    },

    removeTask: async (taskId) => {
        await client.delete(`/tasks/${taskId}`);
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== taskId) }));
    },
}));
