import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import HomePage from './pages/Home';
import ProfilePage from './pages/Profile';
import { FullScreenPlayer } from './components/player/FullScreenPlayer';
import { usePlayerStore } from './store/usePlayerStore';
import { motion } from 'framer-motion';

// Mini Player
const MiniPlayer = ({ onClick }: { onClick: () => void }) => {
  const { currentTrack, isPlaying, play, pause } = usePlayerStore();
  if (!currentTrack) return null;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      onClick={onClick}
      className="fixed bottom-[85px] left-4 right-4 h-16 glass-panel-heavy rounded-xl flex items-center p-2 pr-4 z-40 cursor-pointer border border-[#8EB69B]/20"
    >
      <img
        src={currentTrack.coverUrl}
        className="h-12 w-12 rounded-lg object-cover bg-black/20"
        alt=""
      />
      <div className="ml-3 flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{currentTrack.title}</p>
        <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); isPlaying ? pause() : play(currentTrack!); }}
        className="p-2 text-white"
      >
        {/* We just switch icon, play/pause logic handled by store */}
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
          {/* Using text for simplicity or import icons again? let's use text for MVP speed if imports complex, but we have icons */}
          {isPlaying ? "||" : "▶"}
        </div>
      </button>
    </motion.div>
  );
}

function App() {
  const [isPlayerOpen, setPlayerOpen] = useState(false);
  const { currentTrack } = usePlayerStore();

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/explore" element={<div className="p-8 text-center text-gray-500">Explore Coming Soon</div>} />
          <Route path="/library" element={<div className="p-8 text-center text-gray-500">Library Coming Soon</div>} />
        </Routes>
      </Layout>

      {/* Persistent Player Elements */}
      {currentTrack && !isPlayerOpen && (
        <MiniPlayer onClick={() => setPlayerOpen(true)} />
      )}

      <FullScreenPlayer isOpen={isPlayerOpen} onClose={() => setPlayerOpen(false)} />
    </BrowserRouter>
  );
}

export default App;
