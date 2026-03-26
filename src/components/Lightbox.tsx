import { useEffect, useCallback, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  alt?: string;
}

const SWIPE_THRESHOLD = 40;

const Lightbox = ({ images, currentIndex, isOpen, onClose, onNavigate, alt = "" }: LightboxProps) => {
  const [direction, setDirection] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const touchRef = useRef<{ startX: number; startY: number; startTime: number; moved: boolean } | null>(null);

  const goNext = useCallback(() => {
    setDirection(1);
    setOffsetX(0);
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setOffsetX(0);
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [isOpen, onClose, goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchRef.current = { startX: touch.clientX, startY: touch.clientY, startTime: Date.now(), moved: false };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchRef.current || images.length <= 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchRef.current.startX;
    const dy = touch.clientY - touchRef.current.startY;

    // If mostly vertical, ignore
    if (!touchRef.current.moved && Math.abs(dy) > Math.abs(dx)) {
      touchRef.current = null;
      return;
    }
    touchRef.current.moved = true;
    setOffsetX(dx);
  };

  const handleTouchEnd = () => {
    if (!touchRef.current) {
      setOffsetX(0);
      return;
    }
    const dx = offsetX;
    const elapsed = Date.now() - touchRef.current.startTime;
    const velocity = Math.abs(dx) / elapsed;

    if (dx < -SWIPE_THRESHOLD || (velocity > 0.3 && dx < -20)) {
      goNext();
    } else if (dx > SWIPE_THRESHOLD || (velocity > 0.3 && dx > 20)) {
      goPrev();
    } else {
      setOffsetX(0);
    }
    touchRef.current = null;
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 250 : -250,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -250 : 250,
      opacity: 0,
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-[110] bg-black rounded-full p-2.5 shadow-lg active:scale-90 transition-transform"
            aria-label="Fechar"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation arrows - overlapping the image */}
          {images.length > 1 && (
            <>
              <button
                onClick={goPrev}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-[110] bg-black rounded-full p-3 shadow-lg active:scale-90 transition-transform"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-7 h-7 text-white" />
              </button>
              <button
                onClick={goNext}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-[110] bg-black rounded-full p-3 shadow-lg active:scale-90 transition-transform"
                aria-label="Próxima foto"
              >
                <ChevronRight className="w-7 h-7 text-white" />
              </button>
            </>
          )}

          {/* Image with native touch swipe */}
          <div
            className="relative z-[105] w-full h-full flex items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`${alt} - foto ${currentIndex + 1}`}
                className="max-h-[85vh] max-w-[92vw] md:max-w-[80vw] object-contain rounded-lg select-none"
                style={{ x: offsetX, touchAction: "pan-y" }}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.2, ease: "easeOut" }}
                draggable={false}
              />
            </AnimatePresence>
          </div>

          {/* Dots */}
          {images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-[110]">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    onNavigate(i);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === currentIndex ? "bg-white w-5" : "bg-white/40"
                  }`}
                  aria-label={`Foto ${i + 1}`}
                />
              ))}
            </div>
          )}

          {/* Counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-sm z-[110]">
            {currentIndex + 1} / {images.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
