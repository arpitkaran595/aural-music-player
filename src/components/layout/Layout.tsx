import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Library, User } from 'lucide-react';
import { cn } from '../../lib/utils'; // adjusted path


// We'll define styles in a module for clear encapsulation or just use inline/global classes
// For this project, I will use a mix of global functional classes and module for specific layout structure

const BottomNav = () => {
    const navItems = [
        { icon: Home, label: 'Home', to: '/' },
        { icon: Compass, label: 'Explore', to: '/explore' },
        { icon: Library, label: 'Library', to: '/library' },
        { icon: User, label: 'Profile', to: '/profile' },
    ];

    return (
        <nav className="fixed bottom-4 left-4 right-4 h-[70px] glass-panel rounded-2xl flex items-center justify-around z-50">
            {navItems.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => cn(
                        "flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all duration-300",
                        isActive ? "text-accent scale-110" : "text-gray-400 hover:text-white"
                    )}
                >
                    <item.icon size={24} strokeWidth={2} />
                    {/* <span className="text-[10px] mt-1">{item.label}</span> Optional label */}
                </NavLink>
            ))}
        </nav>
    );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen pb-32"> {/* pb-32 to account for player + nav */}
            <main className="p-0 animate-fade-in relative z-10">
                {children}
            </main>
            <BottomNav />
        </div>
    );
};
