
import { Play } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Track } from '../../store/usePlayerStore';

interface SongCardProps {
    track: Track;
    onClick: () => void;
    isActive?: boolean;
}

export const SongCard = ({ track, onClick, isActive }: SongCardProps) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors group",
                isActive ? "bg-[#235347] glass-panel" : "hover:bg-[#163832]/50"
            )}
        >
            <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                <img
                    src={track.coverUrl || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop'}
                    alt={track.title}
                    className="w-full h-full object-cover"
                />
                {isActive && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-2 h-2 bg-[#8EB69B] rounded-full animate-pulse" />
                    </div>
                )}
            </div>
            <div className="flex-1 min-w-0">
                <h4 className={cn("font-medium truncate", isActive ? "text-[#8EB69B]" : "text-white")}>
                    {track.title}
                </h4>
                <p className="text-sm text-[#8EB69B]/70 truncate">{track.artist}</p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 p-2 text-[#8EB69B]">
                <Play size={16} fill="currentColor" />
            </button>
        </div>
    );
};
