import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { ArtFrame } from "@/components/ArtFrame";
import { founderProducts } from "@/content";

/** Founder's Collection 001 — merchandise showcase. */
export default function Collection() {
  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-36">
      <Embers count={14} />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-14 text-center">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            Collection 001
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.14em] sm:text-6xl">
            Founder's Collection
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-xl text-lg italic text-muted-foreground">
            Wearable talismans from the mythology — the first edition pieces.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {founderProducts.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.06}>
              <Link
                to={`/collection/${product.id}`}
                className="group block overflow-hidden rounded-xl border border-border/50 bg-card/40 transition-all duration-500 hover:border-primary/50 hover:bg-card/70"
              >
                <ArtFrame
                  src={product.image}
                  label={product.name}
                  aspect="aspect-[4/5]"
                  className="rounded-none border-0 shadow-none transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="p-5">
                  <h3 className="font-display text-lg uppercase tracking-[0.12em] text-foreground group-hover:text-gold">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-sm italic text-muted-foreground">
                    {product.tagline}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-base text-gold">{product.price}</span>
                    <span className="inline-flex items-center gap-1 font-smallcaps text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gold">
                      View <ArrowRight className="h-3.5 w-3.5" />
                    </span>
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
