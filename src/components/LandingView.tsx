import { AnimatePresence, motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const assetUrl = (fileName: string) => `${import.meta.env.BASE_URL}${fileName}`;

interface LandingViewProps {
  onStart: () => void;
}

const backgrounds = [
  { type: 'image', src: assetUrl('foto1.jpg') },
  { type: 'video', src: assetUrl('videoco.mp4') },
  { type: 'image', src: assetUrl('foto2.jpg') },
  { type: 'image', src: assetUrl('foto3.jpg') },
];

const effects = [
  { // Zoom in slowly
    initial: { opacity: 0, scale: 1.05 },
    animate: { opacity: 1, scale: 1.15 },
    exit: { opacity: 0 },
    transition: { opacity: { duration: 2 }, scale: { duration: 10, ease: "linear" } }
  },
  { // Zoom out slowly
    initial: { opacity: 0, scale: 1.15 },
    animate: { opacity: 1, scale: 1.05 },
    exit: { opacity: 0 },
    transition: { opacity: { duration: 2 }, scale: { duration: 10, ease: "linear" } }
  },
  { // Pan Right
    initial: { opacity: 0, x: '-2%', scale: 1.1 },
    animate: { opacity: 1, x: '2%', scale: 1.1 },
    exit: { opacity: 0 },
    transition: { opacity: { duration: 2 }, x: { duration: 10, ease: "linear" } }
  },
  { // Pan Left
    initial: { opacity: 0, x: '2%', scale: 1.1 },
    animate: { opacity: 1, x: '-2%', scale: 1.1 },
    exit: { opacity: 0 },
    transition: { opacity: { duration: 2 }, x: { duration: 10, ease: "linear" } }
  }
];

const IMAGE_DISPLAY_DURATION = 8000;

export function LandingView({ onStart }: LandingViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [effectIndex, setEffectIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const effectInterval = setInterval(() => {
      setEffectIndex((prev) => {
        let next = Math.floor(Math.random() * effects.length);
        while (next === prev && effects.length > 1) {
          next = Math.floor(Math.random() * effects.length);
        }
        return next;
      });
    }, IMAGE_DISPLAY_DURATION);

    return () => clearInterval(effectInterval);
  }, []);

  useEffect(() => {
    if (backgrounds[currentIndex].type !== "image") {
      return;
    }

    const imageTimeout = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
    }, IMAGE_DISPLAY_DURATION);

    return () => clearTimeout(imageTimeout);
  }, [currentIndex]);

  const handleVideoEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
  };

  const currentBg = backgrounds[currentIndex];
  const currentEffect = effects[effectIndex];

  return (
    <motion.div
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 z-0 bg-black overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIndex}
            initial={currentEffect.initial}
            animate={currentEffect.animate}
            exit={currentEffect.exit}
            transition={currentEffect.transition}
            className="absolute inset-0 w-full h-full"
          >
            {currentBg.type === 'image' ? (
              <img
                src={currentBg.src}
                alt="Background"
                className="w-full h-full object-cover opacity-60"
              />
            ) : (
              <video
                ref={videoRef}
                src={currentBg.src}
                autoPlay
                muted
                playsInline
                onEnded={handleVideoEnded}
                className="w-full h-full object-cover opacity-60"
              />
            )}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 pointer-events-none" />
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto flex flex-col items-center pointer-events-none">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="mb-4"
        >
          <span className="uppercase tracking-[0.3em] text-sm text-neutral-300 font-medium">Belgrano, Buenos Aires</span>
        </motion.div>
        
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-light tracking-tight mb-8 max-w-4xl"
        >
          Av. Elcano 3410 The Oldest
        </motion.h1>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
          className="pointer-events-auto"
        >
          <button
            onClick={onStart}
            className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-8 py-4 rounded-full transition-all duration-300"
          >
            <span className="text-sm tracking-widest uppercase">Iniciar Recorrido</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
