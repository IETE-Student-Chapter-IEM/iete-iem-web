import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import OptimizedImage from "./OptimizedImage";
import { EASE_OUT } from "./motionPresets";
import { imageUrl } from "../../lib/image";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 56 : direction < 0 ? -56 : 0,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({
    x: direction > 0 ? -56 : direction < 0 ? 56 : 0,
    opacity: 0,
  }),
};

export default function EventLightbox({
  photos = [],
  title,
  category,
  initialIndex = 0,
  onClose,
}) {
  const count = photos.length;
  const [index, setIndex] = useState(() =>
    clamp(initialIndex, 0, Math.max(count - 1, 0)),
  );
  const [direction, setDirection] = useState(0);
  const closeRef = useRef(null);
  const touchStart = useRef(null);

  const go = useCallback(
    (dir) => {
      if (count <= 1) return;
      setDirection(dir);
      setIndex((current) => (current + dir + count) % count);
    },
    [count],
  );

  const jumpTo = (nextIndex) => {
    if (nextIndex === index) return;
    setDirection(nextIndex > index ? 1 : -1);
    setIndex(nextIndex);
  };

  /* Keyboard controls, focus + body scroll lock */
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus?.({ preventScroll: true });
      }
    };
  }, [go, onClose]);

  /* Warm up the neighbouring photographs */
  useEffect(() => {
    if (count <= 1) return;
    [1, -1].forEach((dir) => {
      const src = photos[(index + dir + count) % count];
      if (!src) return;
      const preload = new Image();
      preload.src = imageUrl(src, 1600);
    });
  }, [index, photos, count]);

  if (!count) return null;

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;
    const dx = event.changedTouches[0].clientX - touchStart.current.x;
    const dy = event.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
    }
  };

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — photograph viewer`}
      className="fixed inset-0 z-[90] flex flex-col bg-forest-950/95 text-paper backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE_OUT }}
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-bright">
            {category || "Photograph"}
          </p>
          <h2 className="mt-1 truncate text-base font-bold tracking-tight text-paper sm:text-lg">
            {title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <span className="hidden font-mono text-xs tracking-wider text-mint-100/65 sm:inline">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-paper transition hover:border-white/40 hover:bg-white/15 active:scale-95"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-5 sm:px-20"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photograph"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-forest-950/70 text-paper transition hover:border-white/40 hover:bg-white/15 active:scale-95 sm:left-6"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photograph"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-forest-950/70 text-paper transition hover:border-white/40 hover:bg-white/15 active:scale-95 sm:right-6"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={2} />
            </button>
          </>
        )}

        <div className="flex h-full w-full max-w-5xl items-center justify-center">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: EASE_OUT }}
              drag={count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_event, info) => {
                if (info.offset.x < -56) go(1);
                else if (info.offset.x > 56) go(-1);
              }}
              className="flex h-full max-h-[70vh] w-full cursor-grab items-center justify-center active:cursor-grabbing"
            >
              <OptimizedImage
                key={photos[index]}
                src={photos[index]}
                alt={`${title} — photograph ${index + 1} of ${count}`}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 960px, 100vw"
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                style={{ backgroundColor: "transparent", backgroundImage: "none" }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Thumbnail rail */}
      {count > 1 && (
        <div
          className="border-t border-white/10 px-4 py-4 sm:px-8"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mx-auto flex max-w-5xl items-center gap-3">
            <span className="hidden shrink-0 font-mono text-[11px] tracking-wider text-mint-100/60 sm:inline">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto py-1">
              {photos.map((photo, photoIndex) => (
                <button
                  key={`${photo}-${photoIndex}`}
                  type="button"
                  onClick={() => jumpTo(photoIndex)}
                  aria-label={`Show photograph ${photoIndex + 1} of ${count}`}
                  aria-current={photoIndex === index}
                  className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md border transition duration-200 ${
                    photoIndex === index
                      ? "border-emerald-bright opacity-100"
                      : "border-white/10 opacity-45 hover:opacity-90"
                  }`}
                >
                  <OptimizedImage
                    src={photo}
                    alt=""
                    sizes="64px"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>,
    document.body,
  );
}
