import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { ArtFrame } from "@/components/ArtFrame";
import { galleryArtworks } from "@/content";

/** Visual gallery with a full-screen viewer (swipe on mobile, arrows on desktop). */
export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) =>
      setActive((cur) =>
        cur === null ? cur : (cur + dir + galleryArtworks.length) % galleryArtworks.length,
      ),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-36">
      <Embers count={16} />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-14 text-center">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            Visual Art
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.16em] sm:text-6xl">
            Gallery
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-xl text-lg italic text-muted-foreground">
            Museum-quality pieces in gold and cosmic dark. Prints coming soon.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {galleryArtworks.map((art, i) => (
            <Reveal key={art.id} delay={i * 0.05}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group block w-full text-left"
              >
                <div className="relative overflow-hidden rounded-lg">
                  <ArtFrame
                    src={art.image}
                    label={art.title}
                    aspect="aspect-square"
                    className="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 rounded-lg ring-0 ring-[hsl(var(--gold)/0.5)] transition-all duration-500 group-hover:ring-2 group-hover:[box-shadow:0_0_40px_-8px_hsl(var(--gold)/0.5)]" />
                </div>
                <h3 className="mt-3 font-display text-sm uppercase tracking-[0.18em] text-foreground/90 transition-colors group-hover:text-gold sm:text-base">
                  {art.title}
                </h3>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <Lightbox
            index={active}
            onClose={close}
            onStep={step}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number;
  onClose: () => void;
  onStep: (dir: number) => void;
}) {
  const art = galleryArtworks[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-background/95 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close viewer"
        className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border/70 text-foreground transition-colors hover:border-primary/60 hover:text-gold"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
        aria-label="Previous artwork"
        className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border/70 text-foreground transition-colors hover:border-primary/60 hover:text-gold md:left-8"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
        aria-label="Next artwork"
        className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border/70 text-foreground transition-colors hover:border-primary/60 hover:text-gold md:right-8"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <motion.div
        key={art.id}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        onDragEnd={(_, info) => {
          if (info.offset.x < -80) onStep(1);
          else if (info.offset.x > 80) onStep(-1);
        }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-6 flex max-h-[86vh] max-w-3xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="gold-frame overflow-hidden rounded-xl">
          <ArtFrame src={art.image} label={art.title} aspect="aspect-square" className="w-[80vw] max-w-2xl border-0 shadow-none" />
        </div>
        <h2 className="mt-6 font-display text-2xl uppercase tracking-[0.16em] text-gold">
          {art.title}
        </h2>
        <p className="mt-2 max-w-md text-center text-base italic text-muted-foreground">
          {art.caption}
        </p>
      </motion.div>
    </motion.div>
  );
}
