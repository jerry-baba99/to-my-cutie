import { useState, ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Smile, Star } from 'lucide-react';
import { playChime, playChimeCascade } from '../../lib/audio';

const REASONS = [
  { text: "Your heartwarming smile that brightens up my whole world 🤍", delay: 0.1 },
  { text: "How secure, comfortable, and truly happy I feel around you ✨", delay: 0.25 },
  { text: "Your adorable habits, gentle energy, and cute laugh 🌷", delay: 0.4 },
  { text: "The deep kindness and pure love you show, even in tiny gestures 💖", delay: 0.55 },
  { text: "You are completely one of a kind, a beautiful soul inside out 🥹", delay: 0.7 }
];

const LOVE_LEVELS = [
  { max: 20, text: "You make my days infinitely happier! 😊" },
  { max: 40, text: "My favorite person in the entire world! 💖" },
  { max: 60, text: "I cherish every single conversation we have. 🌸" },
  { max: 80, text: "My heart beats entirely for you, Suruchi! 🥰" },
  { max: 99, text: "My love for you grows bigger and warmer every second... 🌟" },
  { max: 100, text: "❤️ TO INFINITY AND BEYOND! ALWAYS AND FOREVER! ❤️" }
];

interface ReasonScreenProps {
  onNext: () => void;
}

export default function ReasonScreen({ onNext }: ReasonScreenProps) {
  const [loveValue, setLoveValue] = useState(50);
  const [congratsTriggered, setCongratsTriggered] = useState(false);

  const getLoveText = (val: number) => {
    const level = LOVE_LEVELS.find(lvl => val <= lvl.max);
    return level ? level.text : LOVE_LEVELS[LOVE_LEVELS.length - 1].text;
  };

  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newVal = parseInt(e.target.value);
    setLoveValue(newVal);
    
    // Play a gentle chime mapped to slider value
    const toneIndex = Math.floor(newVal / 10);
    playChime(toneIndex);

    // If hits exactly 100 and hasn't been triggered in a while, play cascade
    if (newVal === 100 && !congratsTriggered) {
      playChimeCascade();
      setCongratsTriggered(true);
    } else if (newVal < 100) {
      setCongratsTriggered(false);
    }
  };

  const handleReasonClick = (index: number) => {
    playChime(index + 2);
  };

  const handleNext = () => {
    playChimeCascade();
    setTimeout(() => {
      onNext();
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md flex flex-col items-center justify-center z-10 px-4"
    >
      <div className="text-center mb-5">
        <h2 className="text-4xl md:text-5xl font-bold font-caveat text-romantic-primary mb-1 bg-white px-6 py-2.5 rounded-full border-4 border-romantic-secondary shadow-md inline-block">
          Why you're so special...
        </h2>
        <p className="text-[11px] font-bold text-romantic-dark bg-white/60 px-3 py-1 rounded-full mt-2 inline-block">
          (Tap reasons to hear warm chimes!)
        </p>
      </div>

      {/* List of reasons */}
      <div className="flex flex-col gap-3.5 w-full mb-6">
        {REASONS.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reason.delay, duration: 0.4 }}
            whileHover={{ scale: 1.02, x: 3 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleReasonClick(index)}
            className="flex items-center gap-3.5 bg-white border-3 border-romantic-secondary rounded-2xl px-5 py-3.5 shadow-sm hover:shadow-md cursor-pointer transition-all duration-200 select-none"
          >
            <div className="relative shrink-0">
              <Heart className="w-5 h-5 text-romantic-primary fill-current" />
              {index % 2 === 0 && (
                <Sparkles className="w-3.5 h-3.5 text-yellow-400 absolute -top-1 -right-1" />
              )}
            </div>

            <p className="text-sm sm:text-base font-semibold text-romantic-dark leading-relaxed">
              {reason.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Interactive Love Meter Slider */}
      <div className="w-full bg-white border-4 border-romantic-secondary rounded-3xl p-4 shadow-md text-center mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-[#0284c7] uppercase tracking-wider flex items-center gap-1">
            <Smile size={14} /> Suruchi Joy Meter
          </span>
          <span className="text-sm font-bold text-romantic-primary bg-pink-50 border border-pink-100 px-2.5 py-0.5 rounded-full animate-bounce">
            {loveValue}%
          </span>
        </div>

        <input
          type="range"
          min="1"
          max="100"
          value={loveValue}
          onChange={handleSliderChange}
          className="w-full h-3 bg-pink-100 rounded-lg appearance-none cursor-pointer accent-romantic-primary focus:outline-none mb-3"
        />

        {/* Dynamic Display Board */}
        <div className="min-h-12 bg-pink-50/60 border border-pink-100 rounded-xl p-2.5 flex items-center justify-center">
          <p className="text-sm font-bold text-romantic-dark leading-normal">
            {getLoveText(loveValue)}
          </p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleNext}
        className="bg-romantic-primary text-white text-lg font-bold py-3.5 px-8 rounded-full shadow-lg border-4 border-romantic-accent flex items-center gap-2 hover:bg-romantic-accent transition-colors duration-200 cursor-pointer w-full justify-center"
      >
        Our Memories & Poems 🌸
      </motion.button>
    </motion.div>
  );
}
