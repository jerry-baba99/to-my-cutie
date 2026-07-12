import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Heart, Sparkles, Star, Award, CheckCircle, Gift } from 'lucide-react';
import { playChime, playChimeCascade } from '../../lib/audio';

const SWEET_QUOTES = [
  "You are my absolute favorite notification.",
  "Your smile is my favorite piece of art in the entire universe.",
  "Every time I think of you, my heart does a little happy dance.",
  "If you were a star, you would be the brightest one in my sky.",
  "You make the world feel like a beautiful storybook.",
  "My happiest place is anywhere as long as you're right there."
];

const PROMISES = [
  "To always protect and cherish your precious smile.",
  "To listen with my whole heart and support your wild dreams.",
  "To be your biggest cheerleader and safest cozy home.",
  "To always make sure you know how incredibly loved you are."
];

const COUPONS = [
  { title: "∞ Warm Hugs", desc: "Redeemable anytime you need comfort.", color: "#ffeef2" },
  { title: "☕ Cozy Tea Date", desc: "A sweet quiet video call together.", color: "#f1f9ff" },
  { title: "✏️ Special Poem", desc: "A brand new poem written on the spot.", color: "#fbf1ff" }
];

interface OutroScreenProps {
  onReset: () => void;
}

export default function OutroScreen({ onReset }: OutroScreenProps) {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [showHearts, setShowHearts] = useState(false);
  const [checkedPromises, setCheckedPromises] = useState<Record<number, boolean>>({});
  const [scratchedCoupons, setScratchedCoupons] = useState<Record<number, boolean>>({});

  const nextQuote = () => {
    // Play sweet randomized chime
    playChime(currentQuoteIndex + 4);
    
    setCurrentQuoteIndex(prev => (prev + 1) % SWEET_QUOTES.length);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 1200);
  };

  const togglePromise = (index: number) => {
    // Play warm feedback sound
    playChime(index + 1);
    
    setCheckedPromises(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleScratch = (index: number) => {
    if (!scratchedCoupons[index]) {
      playChimeCascade();
      setScratchedCoupons(prev => ({
        ...prev,
        [index]: true
      }));
    }
  };

  const handleResetClick = () => {
    playChimeCascade();
    setTimeout(() => {
      onReset();
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center z-10 text-center max-w-md w-full border-4 border-romantic-border bg-[#d7ffae] rounded-[2.5rem] p-4 shadow-xl will-change-transform"
    >
      <div className="flex flex-col items-center justify-center border-4 border-romantic-border rounded-[2rem] px-5 py-8 bg-white w-full relative overflow-hidden">
        
        {/* Floating Heart Blast */}
        <AnimatePresence>
          {showHearts && (
            <div className="absolute inset-0 pointer-events-none z-30">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{
                    opacity: 1,
                    scale: 0.5,
                    x: "50%",
                    y: "50%"
                  }}
                  animate={{
                    opacity: 0,
                    scale: [0.5, 1.5, 1],
                    x: `${50 + (Math.random() * 80 - 40)}%`,
                    y: `${40 + (Math.random() * -120 - 20)}%`
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="absolute text-romantic-primary"
                  style={{
                    left: `${Math.random() * 40 + 30}%`,
                    top: `50%`
                  }}
                >
                  <Heart fill="currentColor" size={Math.random() * 16 + 12} />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Breathtaking Pulsing Heart Emblem */}
        <motion.div
          className="mb-5 mt-2 relative"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <div className="w-28 h-28 bg-white rounded-full border-4 border-[#ffe29c] shadow-[0px_0px_0px_6px_#fff8e7] flex items-center justify-center z-10 relative">
            <Heart className="w-16 h-16 text-romantic-primary fill-current" />
          </div>
          <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-1 -right-1 animate-spin" style={{ animationDuration: '6s' }} />
        </motion.div>

        {/* Loving Header */}
        <h1 className="text-4xl md:text-5xl font-caveat font-bold text-romantic-primary mb-1 text-balance">
          You are My Universe, Suruchi!
        </h1>

        <p className="text-sm font-bold text-romantic-dark mb-4">
          Never, ever forget how much you are loved.
        </p>

        {/* Compliment Board Box */}
        <div className="bg-[#fff9fa] border-2 border-[#ffd2df] rounded-2xl p-4 w-full mb-5 shadow-inner relative">
          <span className="text-[10px] uppercase font-bold text-romantic-primary bg-white border border-[#ffd2df] px-2 py-0.5 rounded-full absolute -top-2.5 left-4">
            ✦ Compliment for Suruchi ✦
          </span>
          <div className="min-h-16 flex items-center justify-center py-2 px-1">
            <p className="font-caveat text-[22px] font-bold text-romantic-dark leading-snug">
              "{SWEET_QUOTES[currentQuoteIndex]}"
            </p>
          </div>
          <button
            onClick={nextQuote}
            className="text-xs bg-romantic-primary text-white font-bold py-1.5 px-4 rounded-full mt-2 border-2 border-romantic-accent hover:bg-romantic-accent transition-colors duration-200 cursor-pointer"
          >
            Get Another Compliment ✨
          </button>
        </div>

        {/* Exclusive Scratch Love Coupons Block */}
        <div className="border-2 border-pink-200 bg-[#fffbfc] rounded-2xl p-4 w-full mb-5 text-left">
          <h4 className="font-caveat text-2xl font-bold text-romantic-primary mb-2 flex items-center gap-1.5 border-b border-pink-100 pb-1.5">
            <Gift size={18} /> Love Coupons for You
          </h4>
          <span className="text-[10px] font-bold text-gray-400 block mb-3">
             Tap to scratch & unveil a romantic gift from me:
          </span>
          <div className="grid grid-cols-3 gap-2">
            {COUPONS.map((coupon, idx) => {
              const isRevealed = !!scratchedCoupons[idx];
              return (
                <div
                  key={idx}
                  onClick={() => handleScratch(idx)}
                  className="h-20 rounded-xl relative overflow-hidden shadow-xs cursor-pointer border-2 transition-all duration-200"
                  style={{
                    backgroundColor: isRevealed ? coupon.color : '#ffb6c1',
                    borderColor: isRevealed ? '#ffd0db' : '#ff8da1'
                  }}
                >
                  {!isRevealed ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-1 text-center">
                      <Sparkles size={16} className="text-white mb-1 animate-pulse" />
                      <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">Scratch ✦</span>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-1 text-center animate-fade-in">
                      <span className="text-[11px] font-extrabold text-romantic-primary leading-tight">{coupon.title}</span>
                      <span className="text-[8px] font-bold text-romantic-dark/80 mt-1 leading-none leading-tight">{coupon.desc}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Promise Box */}
        <div className="border-2 border-[#d2f3ff] bg-[#f5fdff] rounded-2xl p-4 w-full mb-6 text-left">
          <h4 className="font-caveat text-2xl font-bold text-[#0284c7] mb-2.5 flex items-center gap-1.5 border-b border-[#e0f7fc] pb-1">
            <Award size={18} /> My Personal Promises to You
          </h4>
          <div className="flex flex-col gap-2">
            {PROMISES.map((promise, index) => {
              const isChecked = !!checkedPromises[index];
              return (
                <div
                  key={index}
                  onClick={() => togglePromise(index)}
                  className="flex items-start gap-2.5 cursor-pointer py-0.5 select-none"
                >
                  <div className="mt-0.5 shrink-0">
                    {isChecked ? (
                      <CheckCircle size={16} className="text-[#0284c7] fill-current" />
                    ) : (
                      <div className="w-4 h-4 rounded-md border-2 border-[#b3ebf2] bg-white transition-all duration-200" />
                    )}
                  </div>
                  <p className={`text-xs font-semibold leading-relaxed transition-all duration-200 ${isChecked ? 'text-gray-400 line-through' : 'text-romantic-dark'}`}>
                    {promise}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Read Again Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleResetClick}
          className="text-romantic-primary font-bold py-3 px-8 rounded-full border-4 border-romantic-primary bg-white flex items-center gap-2 hover:bg-[#fff0f3] transition-colors duration-200 cursor-pointer w-full justify-center"
        >
          Start Again <RotateCcw size={16} />
        </motion.button>
      </div>
    </motion.div>
  );
}
