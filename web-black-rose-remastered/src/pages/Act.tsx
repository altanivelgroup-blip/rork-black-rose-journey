import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { getAct, acts } from "@/content";

/** Act cover — lists the poems within a single act. */
export default function Act() {
  const { actId = "" } = useParams();
  const act = getAct(actId);

  if (!act) return <Navigate to="/journey" replace />;

  const actIndex = acts.findIndex((a) => a.id === act.id);
  const nextAct = acts[actIndex + 1];

  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-36">
      <Embers count={14} />
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <Link
            to="/journey"
            className="mb-10 inline-flex items-center gap-2 font-smallcaps text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" /> All Acts
          </Link>
        </Reveal>

        <Reveal className="mb-14 text-center">
          <p className="font-smallcaps text-xs uppercase tracking-[0.5em] text-gold/80">
            {act.label}
          </p>
          <h1 className="gold-gradient-text mt-3 font-display text-5xl font-bold uppercase tracking-[0.14em] sm:text-7xl">
            {act.title}
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-xl text-lg italic text-muted-foreground">
            {act.description}
          </p>
        </Reveal>

        <div className="space-y-3">
          {act.poems.map((poem, i) => (
            <Reveal key={poem.id} delay={i * 0.05}>
              <Link
                to={`/journey/${act.id}/${poem.id}`}
                className="group flex items-center justify-between gap-4 rounded-lg border border-border/40 bg-card/30 px-6 py-5 transition-all duration-500 hover:border-primary/50 hover:bg-card/60"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-display text-lg text-gold/60">
                    {poem.subtitle ?? String(i + 1)}
                  </span>
                  <span className="font-display text-xl uppercase tracking-wide text-foreground md:text-2xl">
                    {poem.title}
                  </span>
                </div>
                <ArrowRight className="h-5 w-5 text-gold/70 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </div>

        {nextAct && (
          <Reveal className="mt-14 text-center">
            <Link
              to={`/journey/${nextAct.id}`}
              className="inline-flex items-center gap-2 font-smallcaps text-[0.72rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold"
            >
              Next: {nextAct.label} — {nextAct.title}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        )}
      </div>
    </div>
  );
}
