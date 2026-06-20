import { useState } from "react";
import { Lock } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { ArtFrame } from "@/components/ArtFrame";
import { cn } from "@/lib/utils";
import { storeCategories, storeProducts } from "@/content";
import type { StoreCategoryId } from "@/content";

/** Commerce structure only — categories + products, no payment connected. */
export default function Store() {
  const [active, setActive] = useState<StoreCategoryId | "all">("all");

  const visible =
    active === "all" ? storeProducts : storeProducts.filter((p) => p.category === active);

  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-36">
      <Embers count={14} />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-12 text-center">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            The Atelier
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.16em] sm:text-6xl">
            Store
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
          <p className="mx-auto max-w-xl text-lg italic text-muted-foreground">
            Books, digital access, art prints, and apparel — checkout arriving soon.
          </p>
        </Reveal>

        {/* Category filter */}
        <Reveal className="mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            <CategoryChip
              label="All"
              active={active === "all"}
              onClick={() => setActive("all")}
            />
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
          <Reveal className="mb-10 text-center">
            <p className="mx-auto max-w-lg text-base italic text-muted-foreground">
              {storeCategories.find((c) => c.id === active)?.description}
            </p>
          </Reveal>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/50 bg-card/40 transition-all duration-500 hover:border-primary/50 hover:bg-card/70">
                <ArtFrame
                  src={product.image}
                  label={product.name}
                  aspect="aspect-[4/5]"
                  className="rounded-none border-0 shadow-none transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-smallcaps text-[0.58rem] uppercase tracking-[0.3em] text-gold/70">
                    {storeCategories.find((c) => c.id === product.category)?.name}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg uppercase tracking-[0.1em] text-foreground group-hover:text-gold">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm italic text-muted-foreground">
                    {product.tagline}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-display text-base text-gold">{product.price}</span>
                    <span className="inline-flex items-center gap-1.5 font-smallcaps text-[0.58rem] uppercase tracking-[0.25em] text-muted-foreground/70">
                      <Lock className="h-3 w-3" /> Soon
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <p className="mx-auto max-w-md text-[0.78rem] italic text-muted-foreground/60">
            Commerce architecture is ready for secure checkout integration in a
            future release. No payment is processed yet.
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
        "rounded-full border px-5 py-2.5 font-smallcaps text-[0.66rem] uppercase tracking-[0.25em] transition-all duration-300",
        active
          ? "border-primary bg-primary/10 text-gold"
          : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}
