import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Embers } from "@/components/Embers";
import { HERO_COVER } from "@/content";

/** Full-screen cinematic landing — the doorway into the living art book. */
export default function Landing() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Hero artwork with slow zoom */}
      <div className="absolute inset-0">
        <img
          src={HERO_COVER}
          alt="Black Rose Remastered cover artwork"
          className="h-full w-full animate-slow-zoom object-cover object-center"
        />
        {/* Atmospheric lighting overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,transparent,hsl(var(--background)/0.85))]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_30%,hsl(var(--gold)/0.14),transparent)]" />
      </div>

      <Embers count={32} />

      {/* Title */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="mb-6 font-smallcaps text-[0.7rem] uppercase tracking-[0.5em] text-gold/80"
        >
          The Visual Edition
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.18em" }}
          transition={{ duration: 1.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="gold-gradient-text font-display text-5xl font-bold uppercase leading-none sm:text-7xl md:text-8xl"
        >
          Black Rose
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.4, delay: 1.1 }}
          className="gold-hairline my-6 w-48 sm:w-64"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.2 }}
          className="max-w-3xl font-display text-base uppercase leading-loose tracking-[0.28em] text-foreground/85 sm:text-xl"
        >
          Every Image Tells a Story.<br />
          Every Story Asks a Question.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.6 }}
          className="mt-12"
        >
          <Link
            to="/gallery"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-primary/50 px-9 py-4 font-smallcaps text-xs uppercase tracking-[0.3em] text-gold transition-all duration-500 hover:border-primary hover:text-primary-foreground"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[hsl(var(--gold-soft))] to-[hsl(var(--gold-deep))] transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative z-10">Enter the Collection</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll-cue / future motion placeholder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 2.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center"
      >
        <span className="font-smallcaps text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground/60">
          Motion · Narration · Coming
        </span>
      </motion.div>
    </section>
  );
}
