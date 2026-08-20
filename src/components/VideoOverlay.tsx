import { motion, AnimatePresence } from "motion/react";
import { X, Volume2, VolumeX } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const videoUrl = `${import.meta.env.BASE_URL}video.mp4`;

interface VideoOverlayProps {
  onClose: () => void;
}

export function VideoOverlay({ onClose }: VideoOverlayProps) {
  const [muted, setMuted] = useState(true);
  const [showText, setShowText] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Show text after a small delay initially
    const showTimeout = setTimeout(() => {
      setShowText(true);
      
      // Hide permanently after 8 seconds
      const hideTimeout = setTimeout(() => {
        setShowText(false);
      }, 8000);

      return () => clearTimeout(hideTimeout);
    }, 1500);

    return () => clearTimeout(showTimeout);
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  return (
    <motion.div
      initial={{ clipPath: "polygon(0 50%, 100% 50%, 100% 50%, 0 50%)", opacity: 0 }}
      animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", opacity: 1 }}
      exit={{ clipPath: "polygon(0 50%, 100% 50%, 100% 50%, 0 50%)", opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 bg-black flex flex-col"
    >
      <div className="absolute inset-0 overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          loop
          muted={muted}
          playsInline
          className="w-full h-full object-contain md:object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-end p-8 md:p-16 max-w-4xl pointer-events-none">
        <AnimatePresence>
          {showText && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.8 }}
            >
              <span className="uppercase tracking-[0.2em] text-xs text-amber-500 font-semibold mb-3 block">
                Historia & Legado
              </span>
              <h2 className="text-4xl md:text-6xl font-light text-white tracking-tight mb-6">
                The Oldest Bar
              </h2>
              <p className="text-neutral-300 text-lg md:text-xl leading-relaxed font-light max-w-2xl">
                Un clásico atemporal en el corazón de Avenida Elcano. The Oldest Bar ha sido el punto de encuentro para generaciones en Belgrano, fusionando la coctelería tradicional con la calidez de un refugio de época. Cada rincón cuenta una historia, cada trago es un homenaje a las raíces porteñas.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={onClose}
        className="absolute top-8 right-8 z-20 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-full text-white transition-all duration-300"
      >
        <X className="w-5 h-5" />
      </button>

      <button
        onClick={toggleMute}
        className="absolute bottom-8 right-8 z-20 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-full text-white transition-all duration-300"
      >
        {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>
    </motion.div>
  );
}
