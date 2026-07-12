import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import IntroScreen from './components/screens/IntroScreen';
import ReasonScreen from './components/screens/ReasonScreen';
import GalleryScreen from './components/screens/GalleryScreen';
import LetterScreen from './components/screens/LetterScreen';
import OutroScreen from './components/screens/OutroScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [bgBubblePositions, setBgBubblePositions] = useState<{ x: number; y: number; size: number }[]>([]);

  // Generate some beautiful randomized decorative background positions upon client mount
  useEffect(() => {
    const bubbles = Array.from({ length: 8 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 8
    }));
    setBgBubblePositions(bubbles);
  }, []);

  return (
    <div className="min-h-screen bg-[#f1dce4] overflow-hidden flex flex-col items-center justify-center relative px-4 py-8 select-none">
      
      {/* Decorative Interactive Background (Bubbles & Hearts) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft Ambient Radial Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-300/30 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-rose-300/25 blur-[100px]" />
        
        {/* Floating background decorative hearts */}
        {bgBubblePositions.map((pos, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 15, 0],
              opacity: [0.15, 0.4, 0.15],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 6 + (i % 3) * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4
            }}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              color: i % 2 === 0 ? '#ff69b4' : '#ffb6c1'
            }}
            className="absolute"
          >
            <Heart size={pos.size} fill="currentColor" className="opacity-40" />
          </motion.div>
        ))}
      </div>

      {/* Screen Router wrapped in AnimatePresence for rich slide/fade transitions */}
      <AnimatePresence mode="wait">
        {currentScreen === 0 && (
          <motion.div key="intro" className="w-full flex justify-center">
            <IntroScreen onNext={() => setCurrentScreen(1)} />
          </motion.div>
        )}
        {currentScreen === 1 && (
          <motion.div key="reason" className="w-full flex justify-center">
            <ReasonScreen onNext={() => setCurrentScreen(2)} />
          </motion.div>
        )}
        {currentScreen === 2 && (
          <motion.div key="gallery" className="w-full flex justify-center">
            <GalleryScreen onNext={() => setCurrentScreen(3)} />
          </motion.div>
        )}
        {currentScreen === 3 && (
          <motion.div key="letter" className="w-full flex justify-center">
            <LetterScreen onNext={() => setCurrentScreen(4)} />
          </motion.div>
        )}
        {currentScreen === 4 && (
          <motion.div key="outro" className="w-full flex justify-center">
            <OutroScreen onReset={() => setCurrentScreen(0)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loving Footer (Perfect, custom, and sweet) */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="fixed bottom-4 text-xs font-bold text-romantic-dark/65 bg-white/40 backdrop-blur-xs px-4 py-1.5 rounded-full border border-white/30 flex items-center gap-1.5 shadow-xs z-50 pointer-events-none"
      >
        <span>Made with infinite love for Suruchi</span>
        <Heart size={11} fill="#ff69b4" className="text-romantic-primary animate-pulse" />
      </motion.div>
    </div>
  );
}
