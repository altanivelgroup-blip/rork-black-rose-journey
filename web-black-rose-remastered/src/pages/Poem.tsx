import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Film, Layers, Play } from "lucide-react";

import { Embers } from "@/components/Embers";
import { ArtFrame } from "@/components/ArtFrame";
import { journeyFlow } from "@/content";
import { useExperience } from "@/experience/ExperienceContext";

/** A single poem page — title, verse, artwork, narration, motion, Prev/Next. */
export default function Poem() {
  const { actId = "", poemId = "" } = useParams();
  const { narration } = useExperience();

  const position = useMemo(
    () => journeyFlow.findIndex((e) => e.act.id === actId && e.poem.id === poemId),
    [actId, poemId],
  );

  if (position === -1) return <Navigate to="/journey" replace />;

  const entry = journeyFlow[position];
  const prev = journeyFlow[position - 1];
  const next = journeyFlow[position + 1];
  const { act, poem } = entry;
  const hasHero = Boolean(poem.heroArtwork);

  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-32">
      <Embers count={12} />
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Link
          to={`/journey/${act.id}`}
          className="mb-10 inline-flex items-center gap-2 font-smallcaps text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" /> {act.label} — {act.title}
        </Link>

        <motion.article
          key={poem.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className={
            hasHero
              ? "mx-auto max-w-5xl"
              : "grid gap-12 md:grid-cols-[1fr_0.85fr] md:items-start"
          }
        >
          {/* Verse column */}
          <div className={hasHero ? "mx-auto w-full max-w-5xl" : undefined}>
            <p className="font-smallcaps text-xs uppercase tracking-[0.4em] text-gold/80">
              {poem.subtitle ?? act.label}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-wide text-foreground sm:text-5xl">
              {poem.title}
            </h1>
            <div className="gold-hairline my-8 w-32" />

            {poem.heroArtwork ? (
              <motion.img
                src={poem.heroArtwork}
                alt={`${poem.title} official hero artwork`}
                className={
                  hasHero
                    ? "mx-auto mb-20 mt-16 h-auto w-full max-w-5xl object-contain"
                    : "my-12 h-auto w-full object-contain"
                }
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                loading="lazy"
                decoding="async"
              />
            ) : null}

            {poem.stanzas.length > 0 ? (
              <div className={hasHero ? "mx-auto max-w-3xl space-y-8" : "space-y-7"}>
                {poem.stanzas.map((stanza, i) => (
                  <p
                    key={i}
                    className="whitespace-pre-line text-lg leading-relaxed text-foreground/85 sm:text-xl"
                  >
                    {stanza}
                  </p>
                ))}
              </div>
            ) : null}

            {/* Narration control */}
            <div className={hasHero ? "mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-4" : "mt-10 flex flex-wrap items-center gap-4"}>
              <button
                type="button"
                disabled={!narration || !poem.narrationUrl}
                className="group inline-flex items-center gap-3 rounded-full border border-border/70 bg-card/40 px-5 py-3 font-smallcaps text-[0.68rem] uppercase tracking-[0.25em] text-foreground transition-all hover:border-primary/60 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Play className="h-4 w-4 text-gold" />
                {narration
                  ? poem.narrationUrl
                    ? "Play Narration"
                    : "Narration — Coming Soon"
                  : "Narration Off"}
              </button>
              <span className="font-smallcaps text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground/60">
                Voice selection arriving in a future chapter
              </span>
            </div>
          </div>

          {!hasHero ? (
            /* Visual column */
            <div className="space-y-5">
              <ArtFrame src={poem.artwork} label="Poem Artwork" aspect="aspect-[4/5]" />
              <div className="gold-frame relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-card">
                {poem.motionUrl ? (
                  <video
                    src={poem.motionUrl}
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Film className="h-6 w-6 text-gold/50" />
                    <span className="font-smallcaps text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground/70">
                      Motion Artwork
                    </span>
                    <span className="text-[0.66rem] italic text-muted-foreground/50">
                      Animation coming soon
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 text-[0.66rem] italic text-muted-foreground/50">
                <Layers className="h-3.5 w-3.5" />
                Layered visuals & narration are reserved for this page.
              </div>
            </div>
          ) : null}
        </motion.article>

        {/* Prev / Next */}
        <nav className={hasHero ? "mt-24 flex items-stretch justify-between gap-4 border-t border-border/40 pt-10" : "mt-16 flex items-stretch justify-between gap-4 border-t border-border/40 pt-8"}>
          {prev ? (
            <Link
              to={`/journey/${prev.act.id}/${prev.poem.id}`}
              className="group flex flex-1 flex-col items-start gap-1 text-left"
            >
              <span className="inline-flex items-center gap-2 font-smallcaps text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors group-hover:text-gold">
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </span>
              <span className="font-display text-base uppercase tracking-wide text-foreground/80 group-hover:text-foreground">
                {prev.poem.title}
              </span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}

          {next ? (
            <Link
              to={`/journey/${next.act.id}/${next.poem.id}`}
              className="group flex flex-1 flex-col items-end gap-1 text-right"
            >
              <span className="inline-flex items-center gap-2 font-smallcaps text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors group-hover:text-gold">
                Next <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="font-display text-base uppercase tracking-wide text-foreground/80 group-hover:text-foreground">
                {next.poem.title}
              </span>
            </Link>
          ) : (
            <Link
              to="/journey"
              className="group flex flex-1 flex-col items-end gap-1 text-right"
            >
              <span className="inline-flex items-center gap-2 font-smallcaps text-[0.62rem] uppercase tracking-[0.3em] text-gold">
                The End <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="font-display text-base uppercase tracking-wide text-foreground/80">
                Return to the Acts
              </span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
