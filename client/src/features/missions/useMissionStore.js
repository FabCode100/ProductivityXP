import { create } from 'zustand';
import client from '../../api/client';

export const useMissionStore = create((set, get) => ({
    missions: [],
    loading: false,

    fetchMissions: async () => {
        set({ loading: true });
        try {
            const { data } = await client.get('/missions');
            set({ missions: data.missions });
        } catch (error) {
            console.error('Failed to fetch missions', error);
        } finally {
            set({ loading: false });
        }
    },
}));
