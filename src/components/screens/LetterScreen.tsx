import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, MailOpen } from 'lucide-react';
import { playChime, playChimeCascade } from '../../lib/audio';

const messageStarting = "Dear Suruchi, My Love...";

const specialMessage = `From the moment you entered my world, you have brought a light and warmth that no one else ever could.

I love everything about you: the comforting peace you carry, your adorable little laugh, your gentle energy, and the beautiful way you make me feel so safe and valued just being near you.

You are incredibly precious to me. Whenever you have even the tiniest doubt or feel overwhelmed, open this letter, smile, and remember that I am right here, loving, supporting, and appreciating you exactly as you are.`;

const messageEnding = "Always & Forever yours ❤️";

interface LetterScreenProps {
  onNext: () => void;
}

export default function LetterScreen({ onNext }: LetterScreenProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleEnvelopeClick = () => {
    // Play sweet sequence when flipping to open
    if (!isFlipped) {
      playChimeCascade();
    } else {
      playChime(4);
    }
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    playChimeCascade();
    setTimeout(() => {
      onNext();
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
      className="z-10 flex flex-col items-center justify-center w-full relative max-w-md px-4"
    >
      <div className="mb-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold font-caveat text-romantic-primary bg-white px-6 py-3 rounded-full border-4 border-romantic-secondary shadow-md inline-block">
          A Message for Suruchi 💌
        </h2>
      </div>

      {/* 3D Envelope Container */}
      <div
        style={{ perspective: 1200 }}
        className="w-full h-96 relative"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{
            duration: 0.8,
            type: 'spring',
            stiffness: 70,
            damping: 14
          }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full cursor-pointer"
          onClick={handleEnvelopeClick}
        >
          {/* FRONT OF ENVELOPE */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="absolute inset-0 bg-[#fffbf0] rounded-[2rem] border-4 border-romantic-secondary shadow-lg flex flex-col items-center justify-center p-6"
          >
            <motion.div
              className="w-24 h-24 bg-white border-4 border-romantic-secondary rounded-full flex items-center justify-center mb-6"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Heart className="w-12 h-12 text-romantic-primary fill-current" />
            </motion.div>
            
            <p className="text-romantic-primary font-bold text-xl font-caveat tracking-wider animate-pulse flex items-center gap-1.5">
              <Sparkles size={16} /> Tap to open letter ✨
            </p>
          </div>

          {/* BACK OF ENVELOPE (The actual written letter) */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
            className="absolute inset-0 bg-[#fffdf6] border-4 border-romantic-secondary rounded-[2rem] shadow-xl flex flex-col overflow-hidden"
          >
            <div className="h-full w-full p-6 relative flex flex-col">
              {/* Sweet Header */}
              <h4 className="font-caveat text-3xl font-bold text-romantic-primary border-b-2 border-[#fff0f3] pb-2 mb-3 shrink-0">
                {messageStarting}
              </h4>

              {/* Scrollable Letter Content */}
              <div
                className="flex-1 overflow-y-auto pr-1"
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                <p className="font-caveat text-[22px] leading-relaxed font-bold text-romantic-dark whitespace-pre-wrap">
                  {specialMessage}
                </p>
              </div>

              {/* Sweet Footer */}
              <div className="font-caveat text-2xl text-romantic-primary font-bold text-right border-t-2 border-[#fff0f3] pt-2 mt-3 shrink-0">
                {messageEnding}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Continuation Button (Only visible after letter is opened / flipped) */}
      <AnimatePresence>
        {isFlipped && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="bg-romantic-primary text-white text-lg font-bold py-3.5 px-8 rounded-full border-4 border-romantic-accent shadow-lg mt-8 flex items-center gap-2 hover:bg-romantic-accent transition-colors duration-200 cursor-pointer z-20"
          >
            Read My Promises <MailOpen className="w-5 h-5 text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
