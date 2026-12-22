import { useState } from 'react';
import { AdminUpload } from '../components/admin/AdminUpload';
import { Button } from '../components/ui/Primitives';
import { Settings as SettingsIcon, LogOut, Upload as UploadIcon, User } from 'lucide-react';

export default function ProfilePage() {
    const [showUpload, setShowUpload] = useState(false);

    return (
        <div className="p-6 pt-12 space-y-8">
            <header className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#163832] flex items-center justify-center border-2 border-[#8EB69B]">
                    <User size={32} className="text-[#8EB69B]" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white">Guest User</h1>
                    <p className="text-sm text-[#8EB69B]">Music Lover</p>
                </div>
            </header>

            <section className="space-y-4">
                <div className="glass-panel p-1 rounded-2xl overflow-hidden">
                    <Button
                        variant="ghost"
                        className="w-full justify-start h-14"
                        onClick={() => setShowUpload(!showUpload)}
                    >
                        <UploadIcon className="mr-3" size={20} />
                        {showUpload ? 'Hide Admin Panel' : 'Admin: Upload Music'}
                    </Button>

                    {showUpload && (
                        <div className="p-2 border-t border-[#8EB69B]/10">
                            <AdminUpload />
                        </div>
                    )}
                </div>

                <div className="glass-panel p-1 rounded-2xl">
                    <Button variant="ghost" className="w-full justify-start h-14">
                        <SettingsIcon className="mr-3" size={20} />
                        Settings & Preferences
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-14 text-red-300 hover:text-red-200 hover:bg-red-500/10">
                        <LogOut className="mr-3" size={20} />
                        Sign Out
                    </Button>
                </div>
            </section>
        </div>
    );
}
