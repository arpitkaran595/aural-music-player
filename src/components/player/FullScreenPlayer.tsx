import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, ListMusic } from 'lucide-react';
import { usePlayerStore } from '../../store/usePlayerStore';
import { cn } from '../../lib/utils';
import { db } from '../../lib/db';

export const FullScreenPlayer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const { currentTrack, isPlaying, play, pause, next, prev, isShuffle, isRepeat, toggleShuffle, toggleRepeat } = usePlayerStore();
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [progress, setProgress] = useState(0); // 0-100
    const [blobUrl, setBlobUrl] = useState<string | null>(null);

    // Load Audio Logic
    useEffect(() => {
        if (currentTrack) {
            // In a real scenario, usePlayerStore might hold strings, but here we need to fetch the blob again often, 
            // OR we just used URL.createObjectURL earlier.
            // Let's assume currentTrack has valid object URLs for now.
            // But wait, if page reloads, URLs die. We need to fetch from DB usually.
            // For this MVP, let's assume we fetch fresh from DB or use the passed URL (which should be managed carefully).
            // Let's re-fetch from IDB to be safe if URL is missing/revoked.

            // Actually, the Store shouldn't store Blobs directly in Queue to avoid memory/clone issues,
            // but for simplicity in MVP we might have. 
            // Better: Store IDs in queue, fetch Blob on play.

            let activeUrl = currentTrack.audioUrl;

            if (!activeUrl) {
                // Try fetching from DB if URL missing
                db.getSong(currentTrack.id).then(song => {
                    if (song) {
                        const url = URL.createObjectURL(song.audioBlob);
                        setBlobUrl(url);
                    }
                });
            } else {
                setBlobUrl(activeUrl);
            }

            return () => {
                // Revoke if we created it locally in this component
                if (!activeUrl && blobUrl) URL.revokeObjectURL(blobUrl);
            }
        }
    }, [currentTrack]);

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) audioRef.current.play().catch(e => console.log('Playback prevented', e));
            else audioRef.current.pause();
        }
    }, [isPlaying, blobUrl]); // blobUrl dependency ensures we play when src changes

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const current = audioRef.current.currentTime;
            const duration = audioRef.current.duration;
            setProgress((current / duration) * 100);
        }
    };

    const handleEnded = () => {
        // Auto next
        next();
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseFloat(e.target.value);
        if (audioRef.current) {
            audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
        }
        setProgress(val);
    };

    if (!currentTrack) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed inset-0 z-50 bg-[#051F20] flex flex-col"
                >
                    {/* Audio Element Hidden */}
                    <audio
                        ref={audioRef}
                        src={blobUrl || ''}
                        onTimeUpdate={handleTimeUpdate}
                        onEnded={handleEnded}
                    />

                    {/* Header */}
                    <div className="flex items-center justify-between p-6 mt-2">
                        <button onClick={onClose} className="p-2 text-white/80">
                            <ChevronDown size={28} />
                        </button>
                        <span className="text-xs font-medium tracking-widest text-[#8EB69B] uppercase">Now Playing</span>
                        <button className="p-2 text-white/80">
                            <ListMusic size={24} />
                        </button>
                    </div>

                    {/* Artwork */}
                    <div className="flex-1 flex items-center justify-center p-8">
                        <motion.div
                            className="relative w-full aspect-square max-h-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <img
                                src={currentTrack.coverUrl || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&h=500&fit=crop'}
                                alt="Album Art"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Controls - Blurred Overlay Area */}
                    <div className="bg-gradient-to-t from-[#0B2B26] via-[#0B2B26]/90 to-transparent pt-12 pb-12 px-8 space-y-8">

                        {/* Info */}
                        <div className="space-y-1">
                            <h2 className="text-2xl font-bold text-white truncate">{currentTrack.title}</h2>
                            <p className="text-lg text-[#8EB69B] truncate">{currentTrack.artist}</p>
                        </div>

                        {/* Seek */}
                        <div className="space-y-2">
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={progress}
                                onChange={handleSeek}
                                className="w-full h-1 bg-[#163832] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-[#8EB69B] [&::-webkit-slider-thumb]:rounded-full"
                            />
                            <div className="flex justify-between text-xs text-gray-400 font-mono">
                                <span>--:--</span> {/* Todo: Format time */}
                                <span>--:--</span>
                            </div>
                        </div>

                        {/* Main Controls */}
                        <div className="flex items-center justify-between">
                            <button
                                onClick={toggleShuffle}
                                className={cn("p-2 transition", isShuffle ? "text-[#8EB69B]" : "text-white/40")}
                            >
                                <Shuffle size={20} />
                            </button>

                            <div className="flex items-center gap-6">
                                <button onClick={prev} className="p-2 text-white hover:text-[#8EB69B] transition">
                                    <SkipBack size={32} fill="currentColor" />
                                </button>

                                <button
                                    onClick={isPlaying ? pause : () => play(currentTrack)}
                                    className="w-20 h-20 rounded-full bg-[#8EB69B] text-[#051F20] flex items-center justify-center hover:scale-105 transition active:scale-95 shadow-lg shadow-[#8EB69B]/20"
                                >
                                    {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                                </button>

                                <button onClick={next} className="p-2 text-white hover:text-[#8EB69B] transition">
                                    <SkipForward size={32} fill="currentColor" />
                                </button>
                            </div>

                            <button
                                onClick={toggleRepeat}
                                className={cn("p-2 transition", isRepeat ? "text-[#8EB69B]" : "text-white/40")}
                            >
                                <Repeat size={20} />
                            </button>
                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
