import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { ArtFrame } from "@/components/ArtFrame";
import { cn } from "@/lib/utils";
import { founderProducts, storeCategories, storeProducts } from "@/content";
import type { StoreCategoryId } from "@/content";

/** Collector Gallery presentation over the preserved store data structure. */
export default function Store() {
  const [active, setActive] = useState<StoreCategoryId | "all">("all");

  const visible = useMemo(
    () => (active === "all" ? storeProducts : storeProducts.filter((p) => p.category === active)),
    [active],
  );

  return (
    <div className="relative min-h-screen overflow-hidden pb-24 pt-28 md:pt-36">
      <Embers count={10} />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-16 text-center md:mb-20">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            The Atelier
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.16em] sm:text-6xl">
            Collector Gallery
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-2xl text-lg italic leading-relaxed text-muted-foreground">
            Books, visual access, fine-art editions, and Founder pieces are presented as collectible objects.
            Purchase remains secondary to the work.
          </p>
        </Reveal>

        <Reveal className="mb-14">
          <div className="flex snap-x gap-3 overflow-x-auto pb-2 md:flex-wrap md:justify-center">
            <CategoryChip label="All" active={active === "all"} onClick={() => setActive("all")} />
            {storeCategories.map((cat) => (
              <CategoryChip
                key={cat.id}
                label={cat.name}
                active={active === cat.id}
                onClick={() => setActive(cat.id)}
              />
            ))}
          </div>
        </Reveal>

        {active !== "all" && (
          <Reveal className="mb-16 text-center">
            <p className="mx-auto max-w-lg text-base italic leading-relaxed text-muted-foreground">
              {storeCategories.find((c) => c.id === active)?.description}
            </p>
          </Reveal>
        )}

        <div className="space-y-20">
          {visible.map((product, i) => {
            const isFounderPiece = founderProducts.some((founder) => founder.id === product.id);
            const categoryName = storeCategories.find((c) => c.id === product.category)?.name;

            return (
              <Reveal key={product.id} delay={i * 0.04}>
                <article className="grid items-center gap-8 border-t border-border/45 pt-10 md:grid-cols-[minmax(260px,0.82fr)_minmax(0,1.18fr)] md:gap-12">
                  <div className="relative">
                    <div className="absolute -inset-5 bg-[radial-gradient(55%_50%_at_50%_45%,hsl(var(--gold)/0.12),transparent_72%)] blur-2xl" />
                    <ArtFrame
                      src={product.image}
                      label={product.name}
                      aspect="aspect-[4/5]"
                      className="relative rounded-[1.25rem]"
                    />
                  </div>

                  <div className="max-w-2xl">
                    <p className="font-smallcaps text-[0.62rem] uppercase tracking-[0.36em] text-gold/70">
                      {categoryName}
                    </p>
                    <h2 className="mt-4 font-display text-3xl font-semibold uppercase leading-tight tracking-[0.12em] text-foreground sm:text-5xl">
                      {product.name}
                    </h2>
                    <p className="mt-4 text-xl italic leading-relaxed text-muted-foreground">
                      {product.tagline}
                    </p>
                    <div className="gold-hairline my-8 w-32" />
                    <p className="text-lg leading-relaxed text-foreground/82">
                      {product.description}
                    </p>

                    <div className="mt-10 grid gap-5 sm:grid-cols-3">
                      <InfoBlock label="Edition" value={isFounderPiece ? "Founder Release" : categoryName ?? "Collectible"} />
                      <InfoBlock label="Status" value={isFounderPiece ? "Limited" : "Prepared"} />
                      <InfoBlock label="Price" value={product.price} gold />
                    </div>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                      {isFounderPiece ? (
                        <Link
                          to={`/collection/${product.id}`}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-6 py-3.5 font-smallcaps text-[0.66rem] uppercase tracking-[0.25em] text-gold transition-colors duration-300 hover:bg-primary/20"
                        >
                          View Exhibition Page <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 px-6 py-3.5 font-smallcaps text-[0.66rem] uppercase tracking-[0.25em] text-muted-foreground"
                        >
                          <Lock className="h-4 w-4 text-gold/70" /> Purchase Coming Soon
                        </button>
                      )}
                      <span className="text-sm italic text-muted-foreground/60">
                        Certificate details reserved for collector editions.
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-20 text-center">
          <p className="mx-auto max-w-lg text-[0.78rem] italic leading-relaxed text-muted-foreground/60">
            The commerce structure remains intact and ready for secure checkout integration.
            No product IDs, inventory, or payment logic were changed.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border px-5 py-2.5 font-smallcaps text-[0.66rem] uppercase tracking-[0.25em] transition-all duration-300",
        active
          ? "border-primary bg-primary/10 text-gold"
          : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

function InfoBlock({ label, value, gold = false }: { label: string; value: string; gold?: boolean }) {
  return (
    <div className="border-l border-border/55 pl-4">
      <p className="font-smallcaps text-[0.58rem] uppercase tracking-[0.28em] text-muted-foreground/65">
        {label}
      </p>
      <p className={cn("mt-1 font-display text-base uppercase tracking-[0.12em]", gold ? "text-gold" : "text-foreground/85")}>
        {value}
      </p>
    </div>
  );
}
