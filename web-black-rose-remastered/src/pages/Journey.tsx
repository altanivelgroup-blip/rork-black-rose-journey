import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { ArtFrame } from "@/components/ArtFrame";
import { acts } from "@/content";

/** The Journey index — choose an act of the digital book. */
export default function Journey() {
  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-36">
      <Embers count={18} />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-16 text-center">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            The Living Book
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.16em] sm:text-6xl">
            The Journey
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-xl text-lg italic text-muted-foreground">
            Four movements of descent, reckoning, becoming, and remastering. Enter
            an act to begin reading.
          </p>
        </Reveal>

        <div className="space-y-10">
          {acts.map((act, i) => (
            <Reveal key={act.id} delay={i * 0.08}>
              <Link
                to={`/journey/${act.id}`}
                className="group grid items-stretch gap-6 rounded-xl border border-border/50 bg-card/40 p-5 transition-all duration-500 hover:border-primary/50 hover:bg-card/70 md:grid-cols-[260px_1fr] md:p-6"
              >
                <ArtFrame
                  src={act.cover}
                  label={act.label}
                  aspect="aspect-[4/3] md:aspect-auto md:h-full"
                  className="transition-transform duration-700 group-hover:scale-[1.01]"
                />
                <div className="flex flex-col justify-center">
                  <span className="font-smallcaps text-xs uppercase tracking-[0.4em] text-gold/80">
                    {act.label}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-wide text-foreground md:text-4xl">
                    {act.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base italic text-muted-foreground">
                    {act.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 font-smallcaps text-[0.7rem] uppercase tracking-[0.3em] text-gold transition-transform duration-500 group-hover:translate-x-1">
                    <BookOpen className="h-4 w-4" />
                    {act.poems.length} Pages — Enter
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
