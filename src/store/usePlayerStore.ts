import { create } from 'zustand';


export interface Track {
    id: string;
    title: string;
    artist: string;
    album: string;
    coverUrl: string; // URL.createObjectURL(blob)
    audioUrl: string; // URL.createObjectURL(blob)
    duration: number;
}

interface PlayerState {
    isPlaying: boolean;
    currentTrack: Track | null;
    queue: Track[];
    volume: number;
    isShuffle: boolean;
    isRepeat: boolean;
    // Actions
    play: (track: Track) => void;
    pause: () => void;
    next: () => void;
    prev: () => void;
    setQueue: (tracks: Track[]) => void;
    toggleShuffle: () => void;
    toggleRepeat: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
    isPlaying: false,
    currentTrack: null,
    queue: [],
    volume: 1,
    isShuffle: false,
    isRepeat: false,

    play: (track) => {
        // If same track, just resume
        if (get().currentTrack?.id === track.id) {
            set({ isPlaying: true });
            return;
        }
        set({ currentTrack: track, isPlaying: true });
    },

    pause: () => set({ isPlaying: false }),

    next: () => {
        const { queue, currentTrack } = get();
        if (queue.length === 0) return;

        // If repeat is ON and single track ... logic usually depends on repeat mode (one vs all)
        // For now simple next logic
        const currentIndex = queue.findIndex(t => t.id === currentTrack?.id);
        const nextIndex = (currentIndex + 1) % queue.length;
        set({ currentTrack: queue[nextIndex], isPlaying: true });
    },

    prev: () => {
        const { queue, currentTrack } = get();
        if (queue.length === 0) return;

        const currentIndex = queue.findIndex(t => t.id === currentTrack?.id);
        const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
        set({ currentTrack: queue[prevIndex], isPlaying: true });
    },

    setQueue: (tracks) => set({ queue: tracks }),

    toggleShuffle: () => set(state => ({ isShuffle: !state.isShuffle })),
    toggleRepeat: () => set(state => ({ isRepeat: !state.isRepeat })),
}));
