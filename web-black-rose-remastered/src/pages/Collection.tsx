import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Hourglass, ScrollText } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { ArtFrame } from "@/components/ArtFrame";
import { founderProducts } from "@/content";

/** Founder's Collection 001 — preserved products, elevated as a limited exhibition. */
export default function Collection() {
  const leadProduct = founderProducts[0];
  const supportingProducts = founderProducts.slice(1);

  return (
    <div className="relative min-h-screen overflow-hidden pb-24 pt-28 md:pt-36">
      <Embers count={12} />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-16 text-center md:mb-24">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            Collection 001
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.14em] sm:text-6xl">
            Founder's Collection
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-2xl text-lg italic leading-relaxed text-muted-foreground">
            Limited Release. Individually Numbered. Certificate of Authenticity Included.
            Once Sold Out, Never Produced Again.
          </p>
        </Reveal>

        {leadProduct && (
          <Reveal className="mb-24">
            <Link
              to={`/collection/${leadProduct.id}`}
              className="group grid min-h-[78vh] items-center gap-10 md:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)]"
            >
              <div className="relative">
                <div className="absolute -inset-8 bg-[radial-gradient(60%_55%_at_50%_45%,hsl(var(--gold)/0.18),transparent_70%)] blur-2xl" />
                <ArtFrame
                  src={leadProduct.image}
                  label={leadProduct.name}
                  aspect="aspect-[4/5]"
                  className="relative rounded-[1.5rem] transition-transform duration-1000 group-hover:scale-[1.015]"
                />
              </div>

              <div className="mx-auto max-w-md md:mx-0">
                <p className="font-smallcaps text-[0.68rem] uppercase tracking-[0.42em] text-gold/75">
                  Limited Release
                </p>
                <h2 className="mt-5 font-display text-3xl font-semibold uppercase leading-tight tracking-[0.14em] text-foreground sm:text-5xl">
                  {leadProduct.name}
                </h2>
                <p className="mt-5 text-xl italic leading-relaxed text-muted-foreground">
                  {leadProduct.tagline}
                </p>
                <div className="gold-hairline my-8 w-32" />
                <p className="text-lg leading-relaxed text-foreground/82">
                  {leadProduct.description}
                </p>
                <div className="mt-10 grid gap-4 text-sm text-muted-foreground sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                  <EditionNote icon={<Hourglass className="h-4 w-4" />} label="Limited" />
                  <EditionNote icon={<ScrollText className="h-4 w-4" />} label="Numbered" />
                  <EditionNote icon={<BadgeCheck className="h-4 w-4" />} label="Certified" />
                </div>
                <div className="mt-10 flex items-center justify-between border-t border-border/50 pt-7">
                  <span className="font-display text-2xl text-gold">{leadProduct.price}</span>
                  <span className="inline-flex items-center gap-2 font-smallcaps text-[0.68rem] uppercase tracking-[0.28em] text-gold transition-transform duration-500 group-hover:translate-x-1">
                    View Piece <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {supportingProducts.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.06}>
              <Link to={`/collection/${product.id}`} className="group block">
                <ArtFrame
                  src={product.image}
                  label={product.name}
                  aspect="aspect-[4/5]"
                  className="rounded-[1rem] transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="mt-5 border-t border-border/40 pt-5">
                  <p className="font-smallcaps text-[0.58rem] uppercase tracking-[0.32em] text-gold/65">
                    Founder Edition
                  </p>
                  <h3 className="mt-2 font-display text-lg uppercase leading-snug tracking-[0.12em] text-foreground transition-colors group-hover:text-gold">
                    {product.name}
                  </h3>
                  <p className="mt-2 min-h-10 text-sm italic leading-relaxed text-muted-foreground">
                    {product.tagline}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-display text-base text-gold">{product.price}</span>
                    <span className="inline-flex items-center gap-1 font-smallcaps text-[0.58rem] uppercase tracking-[0.24em] text-muted-foreground transition-colors group-hover:text-gold">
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

function EditionNote({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 border-l border-primary/35 pl-3 font-smallcaps text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
      <span className="text-gold/80">{icon}</span>
      {label}
    </div>
  );
}
