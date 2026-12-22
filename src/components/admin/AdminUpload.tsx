import { useState } from 'react';
import { db } from '../../lib/db';
import { Button, Input } from '../ui/Primitives';
import { Upload, Music, Image as ImageIcon, Loader2 } from 'lucide-react';


const generateId = () => crypto.randomUUID();

export const AdminUpload = () => {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        title: '',
        artist: '',
        album: '',
        genre: '',
    });
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [coverFile, setCoverFile] = useState<File | null>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>, type: 'audio' | 'cover') => {
        if (e.target.files?.[0]) {
            if (type === 'audio') setAudioFile(e.target.files[0]);
            else setCoverFile(e.target.files[0]);
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!audioFile || !form.title || !form.artist) return;

        setLoading(true);
        try {
            // Create Blobs
            const audioBlob = new Blob([audioFile], { type: audioFile.type });
            const coverBlob = coverFile
                ? new Blob([coverFile], { type: coverFile.type })
                : new Blob([], { type: 'image/png' }); // Placeholder blob or handle null

            // Metadata
            const song = {
                id: generateId(),
                ...form,
                audioBlob,
                coverBlob,
                duration: 0, // In a real app we'd compute this
                addedAt: Date.now(),
            };

            await db.addSong(song);
            alert('Song uploaded successfully!');

            // Reset
            setForm({ title: '', artist: '', album: '', genre: '' });
            setAudioFile(null);
            setCoverFile(null);
        } catch (err) {
            console.error(err);
            alert('Failed to upload song.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 space-y-6">
            <h2 className="text-2xl font-bold text-white">Upload Music</h2>
            <form onSubmit={handleUpload} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm text-gray-400">Song Details</label>
                    <Input
                        placeholder="Song Title"
                        value={form.title}
                        onChange={e => setForm({ ...form, title: e.target.value })}
                        required
                    />
                    <Input
                        placeholder="Artist Name"
                        value={form.artist}
                        onChange={e => setForm({ ...form, artist: e.target.value })}
                        required
                    />
                    <Input
                        placeholder="Album"
                        value={form.album}
                        onChange={e => setForm({ ...form, album: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <label className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition">
                        <input type="file" accept="audio/*" className="hidden" onChange={e => handleFile(e, 'audio')} required />
                        <Music className="mb-2 text-[#8EB69B]" />
                        <span className="text-xs text-center truncate w-full">
                            {audioFile ? audioFile.name : 'Select Audio'}
                        </span>
                    </label>

                    <label className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition">
                        <input type="file" accept="image/*" className="hidden" onChange={e => handleFile(e, 'cover')} />
                        <ImageIcon className="mb-2 text-[#8EB69B]" />
                        <span className="text-xs text-center truncate w-full">
                            {coverFile ? coverFile.name : 'Select Cover'}
                        </span>
                    </label>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin mr-2" /> : <Upload className="mr-2" size={18} />}
                    {loading ? 'Processing...' : 'Upload to Device'}
                </Button>
            </form>
        </div>
    );
};
