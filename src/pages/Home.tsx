import { useEffect, useState } from 'react';
import { db } from '../lib/db';
import { usePlayerStore, type Track } from '../store/usePlayerStore';
import { SongCard } from '../components/ui/SongCard';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
    const [songs, setSongs] = useState<Track[]>([]);
    const [loading, setLoading] = useState(true);
    const { play, currentTrack, setQueue } = usePlayerStore();

    useEffect(() => {
        const fetchSongs = async () => {
            try {
                const allSongs = await db.getAllSongs();
                const formatted: Track[] = allSongs.map(s => ({
                    id: s.id,
                    title: s.title,
                    artist: s.artist,
                    album: s.album,
                    coverUrl: URL.createObjectURL(s.coverBlob),
                    audioUrl: URL.createObjectURL(s.audioBlob),
                    duration: s.duration
                }));
                setSongs(formatted);
            } catch (error) {
                console.error("Failed to load songs", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSongs();
    }, []);

    const handlePlay = (track: Track) => {
        setQueue(songs); // Simple queue: all songs
        play(track);
    };

    return (
        <div className="p-6 space-y-8 min-h-screen pt-12">
            <header>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-[#8EB69B]">
                    Good Afternoon
                </h1>
                <p className="text-[#8EB69B] text-sm mt-1">Start listening to the best streams</p>
            </header>

            <section>
                <h2 className="text-xl font-bold text-white mb-4">Your Library</h2>
                {loading ? (
                    <div className="flex justify-center p-8"><Loader2 className="animate-spin text-[#8EB69B]" /></div>
                ) : songs.length === 0 ? (
                    <div className="text-center p-8 border border-dashed border-[#235347] rounded-xl">
                        <p className="text-gray-400">No music found.</p>
                        <p className="text-sm text-[#8EB69B] mt-2">Go to Profile to upload songs!</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {songs.map(song => (
                            <SongCard
                                key={song.id}
                                track={song}
                                onClick={() => handlePlay(song)}
                                isActive={currentTrack?.id === song.id}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Spacer for Bottom Nav */}
            <div className="h-24"></div>
        </div>
    );
}
