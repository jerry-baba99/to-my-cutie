import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, HelpCircle, Heart, Eye } from 'lucide-react';
import { playChime, playChimeCascade } from '../../lib/audio';

// Imports of generated assets
import starryLoveImg from '../../assets/images/0.jpg';
import cozyDateImg from '../../assets/images/6.jpg';
import sunsetBeachImg from '../../assets/images/20.jpg';

const ALBUM = [
  {
    id: 1,
    title: "My cutiePie",
    image: starryLoveImg,
    poemTitle: "Our Constellation",
    poem: "When stars align and heavens glow,\nAnd silent breezes softly blow,\nMy eyes look up, then look at you,\nMy brightest star is you, Suruchi.",
    color: "#e0ebff"
  },
  {
    id: 2,
    title: "Cozy Moments",
    image: cozyDateImg,
    poemTitle: "Warmth & Hearts",
    poem: "In quiet rooms and morning steam,\nYou're my sweetest awake dream.\nA cup of warmth, a cozy space,\nIs perfect just with your sweet grace.",
    color: "#fff0eb"
  },
  {
    id: 3,
    title: "Poetic Golden Hour",
    image: sunsetBeachImg,
    poemTitle: "Golden Shores",
    poem: "We trace our steps upon the sand,\nAs golden waters kiss the land.\nNo sunset painting can compare,\nTo seeing sunlight in your hair.",
    color: "#fdf0ff"
  }
];

interface GalleryScreenProps {
  onNext: () => void;
}

export default function GalleryScreen({ onNext }: GalleryScreenProps) {
  // Track which polaroids are flipped (expanded or showing the poem)
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleFlip = (id: number) => {
    // Play a distinct chime for each polaroid
    playChime(id * 2);
    
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleNext = () => {
    playChimeCascade();
    setTimeout(() => {
      onNext();
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
      className="z-10 flex flex-col items-center justify-center w-full relative max-w-2xl px-4"
    >
      <div className="mb-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold font-caveat text-romantic-primary bg-white px-6 py-3 rounded-full border-4 border-romantic-secondary shadow-md inline-block">
          Our Miniature Album ✨
        </h2>
        <p className="text-xs sm:text-sm font-bold text-romantic-dark mt-2.5 bg-white/70 px-4 py-1.5 rounded-full inline-block">
           Tap a memory card below to reveal a poem for you...
        </p>
      </div>

      {/* Grid of Polaroid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-xl md:max-w-none">
        {ALBUM.map((card) => {
          const isFlipped = !!flippedCards[card.id];

          return (
            <div
              key={card.id}
              style={{ perspective: 1000 }}
              className="w-full h-[21rem] cursor-pointer"
              onClick={() => toggleFlip(card.id)}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{
                  duration: 0.6,
                  type: 'spring',
                  stiffness: 80,
                  damping: 15
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full h-full"
              >
                {/* CARD FRONT (Polaroid Photo) */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 bg-white rounded-3xl border-4 border-romantic-secondary shadow-lg flex flex-col p-4"
                >
                  <div className="flex-1 w-full rounded-2xl overflow-hidden relative border-2 border-slate-100 bg-slate-50">
                    <img
                      src={card.image}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Hover Badge */}
                    <div className="absolute bottom-2 right-2 bg-romantic-primary/95 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow flex items-center gap-1">
                      <Eye size={10} /> Tap Card
                    </div>
                  </div>
                  
                  {/* Polaroid Label */}
                  <div className="pt-3 pb-1 text-center">
                    <h4 className="font-caveat text-2xl font-bold text-romantic-dark truncate">
                      {card.title}
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Memory #{card.id}
                    </span>
                  </div>
                </div>

                {/* CARD BACK (Poem Page) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                  className="absolute inset-0 bg-[#fffdf6] border-4 border-romantic-secondary rounded-3xl shadow-lg flex flex-col p-5"
                >
                  {/* Sweet Heart Graphic */}
                  <div className="flex justify-between items-center border-b-2 border-[#ffecf0] pb-2 mb-3">
                    <h5 className="font-caveat text-xl font-bold text-romantic-primary">
                      {card.poemTitle}
                    </h5>
                    <Heart className="w-5 h-5 text-romantic-primary fill-current animate-pulse" />
                  </div>

                  {/* Poem Text */}
                  <div className="flex-1 flex items-center justify-center text-center">
                    <p className="font-caveat text-[21px] leading-relaxed font-bold text-romantic-dark whitespace-pre-line italic">
                      "{card.poem}"
                    </p>
                  </div>

                  <div className="text-center pt-2 text-[10px] text-romantic-primary font-bold">
                    Tap to return photo ✦
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Button to proceed to letter */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleNext}
        className="bg-romantic-primary text-white text-lg font-bold py-3.5 px-9 rounded-full shadow-lg border-4 border-romantic-accent mt-8 flex items-center gap-2 hover:bg-romantic-accent transition-colors duration-200 cursor-pointer"
      >
        Read My Secret Letter 💌
      </motion.button>
    </motion.div>
  );
}
