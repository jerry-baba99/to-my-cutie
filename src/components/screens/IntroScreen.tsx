import { motion } from 'motion/react';
import { Heart, Music, Sparkles } from 'lucide-react';
import heyBearImg from '../../assets/images/hey_bear_1783866829156.jpg';
import { playChime, playChimeCascade } from '../../lib/audio';

interface IntroScreenProps {
  onNext: () => void;
}

export default function IntroScreen({ onNext }: IntroScreenProps) {
  const handleProceed = () => {
    playChimeCascade();
    setTimeout(() => {
      onNext();
    }, 600);
  };

  const handleHeartClick = (index: number) => {
    playChime(index);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center z-10 text-center max-w-md w-full border-4 border-romantic-border bg-[#bbdbfd] shadow-xl rounded-[2.5rem] p-4 will-change-transform"
    >
      <div className="flex flex-col items-center justify-center border-4 border-romantic-border rounded-[2rem] px-6 py-10 bg-white w-full relative">
        
        {/* Floating Interactive Hearts / Stars Indicator */}
        <div className="absolute top-4 right-6 text-xs text-romantic-primary/80 font-bold flex items-center gap-1">
          <Sparkles size={12} className="animate-spin" style={{ animationDuration: '4s' }} />
          <span>Tap items to play chimes!</span>
        </div>

        {/* Cute Bear Container with Floating Hearts */}
        <motion.div
          className="mb-6 relative"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 15,
            delay: 0.2
          }}
        >
          {/* Floating tiny interactive hearts that Suruchi can click */}
          <motion.button
            whileHover={{ scale: 1.3, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleHeartClick(5)}
            animate={{ y: [-5, -20], x: [-5, 10], opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            className="absolute -top-3 -right-2 text-rose-500 cursor-pointer focus:outline-none"
            title="Play a note"
          >
            <Heart size={20} fill="currentColor" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.3, rotate: -15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleHeartClick(7)}
            animate={{ y: [-2, -15], x: [10, -5], opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 2.2, delay: 1.2 }}
            className="absolute top-2 -left-5 text-pink-400 cursor-pointer focus:outline-none"
            title="Play a note"
          >
            <Heart size={24} fill="currentColor" />
          </motion.button>

          {/* Styled image wrap */}
          <div 
            onClick={() => handleHeartClick(3)}
            className="w-36 h-36 bg-white rounded-3xl border-4 border-[#ffb6c1] shadow-md flex items-center justify-center overflow-hidden relative cursor-pointer hover:border-romantic-accent transition-colors duration-200"
          >
            <img
              src={heyBearImg}
              alt="Cute Waving Bear"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </motion.div>

        {/* Header with Caveat Font */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-romantic-primary font-caveat tracking-wide">
          Hi Suruchi Cutie :)
        </h1>
        
        <p className="text-lg md:text-xl font-medium text-romantic-dark mb-8 leading-relaxed max-w-xs">
          I made a little space on the web just for you. Ready to see how incredibly special you are to me?
        </p>

        {/* Pulsing Start Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleProceed}
          className="bg-romantic-primary text-white text-xl font-bold py-4 px-10 rounded-full shadow-lg border-4 border-romantic-accent will-change-transform flex items-center gap-2 hover:bg-romantic-accent transition-colors duration-200 cursor-pointer"
        >
          Let's Go! <Heart className="w-6 h-6 fill-current animate-pulse text-white" />
        </motion.button>
      </div>
    </motion.div>
  );
}
