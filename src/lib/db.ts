import { openDB, type DBSchema } from 'idb';

interface Song {
    id: string;
    title: string;
    artist: string;
    album: string;
    coverBlob: Blob; // stored as blob for offline access
    audioBlob: Blob; // stored as blob
    duration: number;
    addedAt: number;
}

interface Playlist {
    id: string;
    name: string;
    songIds: string[];
    createdAt: number;
}

interface AuralDB extends DBSchema {
    songs: {
        key: string;
        value: Song;
        indexes: { 'by-date': number };
    };
    playlists: {
        key: string;
        value: Playlist;
    };
    settings: {
        key: string;
        value: any;
    };
}

const DB_NAME = 'aural-db';
const DB_VERSION = 1;

export const initDB = async () => {
    return openDB<AuralDB>(DB_NAME, DB_VERSION, {
        upgrade(db) {
            if (!db.objectStoreNames.contains('songs')) {
                const songStore = db.createObjectStore('songs', { keyPath: 'id' });
                songStore.createIndex('by-date', 'addedAt');
            }
            if (!db.objectStoreNames.contains('playlists')) {
                db.createObjectStore('playlists', { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains('settings')) {
                db.createObjectStore('settings');
            }
        },
    });
};

export const db = {
    async addSong(song: Song) {
        const db = await initDB();
        return db.put('songs', song);
    },
    async getAllSongs() {
        const db = await initDB();
        return db.getAllFromIndex('songs', 'by-date');
    },
    async getSong(id: string) {
        const db = await initDB();
        return db.get('songs', id);
    },
    async deleteSong(id: string) {
        const db = await initDB();
        return db.delete('songs', id);
    }
};
