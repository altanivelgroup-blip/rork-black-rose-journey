import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, ShoppingBag, Sparkles } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { galleryArtworks } from "@/content";

const GALLERY_WINGS: string[] = [
  "Origins",
  "Chains",
  "Awakening",
  "Freedom",
  "Legacy",
  "Founder's Collection",
];

/** Museum-style gallery: one artwork leads each exhibition moment. */
export default function Gallery() {
  return (
    <div className="relative min-h-screen overflow-hidden pb-24 pt-28 md:pt-36">
      <Embers count={12} />
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-16 text-center md:mb-24">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            First Edition
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.16em] sm:text-6xl">
            Collector Gallery
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-2xl text-lg italic leading-relaxed text-muted-foreground">
            Move slowly. Each image is presented as a room, not a product — a visual
            threshold into the mythology of Black Rose.
          </p>
        </Reveal>

        <Reveal className="mb-20">
          <nav aria-label="Gallery wings" className="flex snap-x gap-3 overflow-x-auto pb-2 md:justify-center">
            {GALLERY_WINGS.map((wing) => (
              <a
                key={wing}
                href={`#${wing.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="shrink-0 rounded-full border border-border/60 px-5 py-2.5 font-smallcaps text-[0.64rem] uppercase tracking-[0.25em] text-muted-foreground transition-colors duration-300 hover:border-primary/60 hover:text-gold"
              >
                {wing}
              </a>
            ))}
          </nav>
        </Reveal>
      </section>

      <div className="space-y-28 md:space-y-36">
        {galleryArtworks.map((art, index) => {
          const wing = GALLERY_WINGS[index % GALLERY_WINGS.length];
          const isReversed = index % 2 === 1;

          return (
            <section
              key={art.id}
              id={
                index < GALLERY_WINGS.length
                  ? wing.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                  : undefined
              }
              className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 px-5 md:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] md:px-8"
            >
              <Reveal className={isReversed ? "md:order-2" : undefined}>
                <motion.div
                  initial={{ opacity: 0.001, scale: 0.985 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div className="absolute -inset-6 bg-[radial-gradient(60%_55%_at_50%_45%,hsl(var(--gold)/0.16),transparent_70%)] blur-2xl" />
                  <figure className="relative overflow-hidden rounded-[1.5rem] border border-primary/25 bg-card/30">
                    <img
                      src={art.image}
                      alt={art.title}
                      loading="lazy"
                      className="h-auto max-h-[82vh] w-full object-contain"
                    />
                  </figure>
                </motion.div>
              </Reveal>

              <Reveal delay={0.08} className={isReversed ? "md:order-1" : undefined}>
                <div className="mx-auto max-w-md md:mx-0">
                  <p className="font-smallcaps text-[0.68rem] uppercase tracking-[0.42em] text-gold/75">
                    {wing}
                  </p>
                  <h2 className="mt-5 font-display text-3xl font-semibold uppercase leading-tight tracking-[0.14em] text-foreground sm:text-5xl">
                    {art.title}
                  </h2>
                  <div className="gold-hairline my-7 w-32" />
                  <p className="text-xl italic leading-relaxed text-muted-foreground">
                    {art.caption}
                  </p>

                  <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link
                      to="/journey"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 px-5 py-3 font-smallcaps text-[0.65rem] uppercase tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-gold"
                    >
                      <BookOpen className="h-4 w-4" /> Read Story
                    </Link>
                    <Link
                      to="/collection"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 px-5 py-3 font-smallcaps text-[0.65rem] uppercase tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-gold"
                    >
                      <Sparkles className="h-4 w-4" /> Collector Editions
                    </Link>
                    <Link
                      to="/store"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-5 py-3 font-smallcaps text-[0.65rem] uppercase tracking-[0.24em] text-gold transition-colors duration-300 hover:bg-primary/20"
                    >
                      <ShoppingBag className="h-4 w-4" /> Purchase
                    </Link>
                  </div>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>

      <Reveal className="mx-auto mt-28 max-w-xl px-5 text-center md:px-8">
        <p className="font-smallcaps text-[0.65rem] uppercase tracking-[0.35em] text-gold/70">
          Print integration prepared
        </p>
        <p className="mt-3 text-sm italic text-muted-foreground/70">
          Future fine-art editions will be introduced without changing the underlying collection structure.
        </p>
        <Link
          to="/collection"
          className="mt-8 inline-flex items-center gap-2 font-smallcaps text-[0.7rem] uppercase tracking-[0.28em] text-gold transition-transform duration-500 hover:translate-x-1"
        >
          Continue to Founder Collection <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </div>
  );
}
