import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, BadgeCheck, Lock, ScrollText, Sparkles } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { ArtFrame } from "@/components/ArtFrame";
import { getProduct, founderProducts } from "@/content";

/** Founder piece exhibition page with purchase kept secondary to the artwork. */
export default function ProductDetail() {
  const { productId = "" } = useParams();
  const product = getProduct(productId);

  if (!product) return <Navigate to="/collection" replace />;

  const others = founderProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-hidden pb-24 pt-28 md:pt-32">
      <Embers count={8} />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Link
          to="/collection"
          className="mb-12 inline-flex items-center gap-2 font-smallcaps text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" /> Founder's Collection
        </Link>

        <section className="grid min-h-[78vh] items-center gap-12 md:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)]">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-8 bg-[radial-gradient(60%_55%_at_50%_45%,hsl(var(--gold)/0.16),transparent_70%)] blur-2xl" />
              <ArtFrame
                src={product.image}
                label={product.name}
                aspect="aspect-[4/5]"
                className="relative rounded-[1.5rem]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mx-auto max-w-lg md:mx-0">
              <p className="font-smallcaps text-xs uppercase tracking-[0.4em] text-gold/80">
                Collection 001 · Limited Release
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold uppercase leading-tight tracking-[0.12em] text-foreground sm:text-6xl">
                {product.name}
              </h1>
              <p className="mt-5 text-xl italic leading-relaxed text-muted-foreground">
                {product.tagline}
              </p>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto mt-20 grid max-w-6xl gap-14 md:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.65fr)] md:items-start">
          <Reveal>
            <article>
              <p className="font-smallcaps text-[0.68rem] uppercase tracking-[0.38em] text-gold/75">
                Story
              </p>
              <div className="gold-hairline my-7 w-32" />
              <p className="text-xl leading-relaxed text-foreground/85">
                {product.description}
              </p>

              <div className="mt-14">
                <p className="font-smallcaps text-[0.68rem] uppercase tracking-[0.38em] text-gold/75">
                  Certificate Information
                </p>
                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  <CertificateNote icon={<Sparkles className="h-4 w-4" />} title="Limited Release" />
                  <CertificateNote icon={<ScrollText className="h-4 w-4" />} title="Individually Numbered" />
                  <CertificateNote icon={<BadgeCheck className="h-4 w-4" />} title="Authenticity Included" />
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="border border-border/50 bg-card/25 p-6 md:sticky md:top-28">
              <p className="font-smallcaps text-[0.65rem] uppercase tracking-[0.34em] text-gold/75">
                Available Edition
              </p>
              <h2 className="mt-4 font-display text-2xl uppercase tracking-[0.12em] text-foreground">
                Founder Edition
              </h2>
              <p className="mt-4 text-sm italic leading-relaxed text-muted-foreground">
                Once sold out, this edition is never produced again.
              </p>
              <div className="my-7 border-t border-border/50" />
              <div className="flex items-end justify-between gap-4">
                <span className="font-smallcaps text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground">
                  Collector Price
                </span>
                <span className="font-display text-3xl text-gold">{product.price}</span>
              </div>

              <button
                type="button"
                disabled
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full border border-border/70 bg-card/40 px-7 py-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground"
              >
                <Lock className="h-4 w-4 text-gold/70" />
                Checkout Coming Soon
              </button>
              <p className="mt-3 text-center text-[0.72rem] italic text-muted-foreground/60">
                Secure checkout remains reserved for the existing commerce integration.
              </p>
            </aside>
          </Reveal>
        </section>

        {others.length > 0 && (
          <Reveal className="mt-28">
            <h2 className="mb-8 text-center font-display text-sm uppercase tracking-[0.3em] text-gold/80">
              Continue Through the Collection
            </h2>
            <div className="grid grid-cols-3 gap-4 md:gap-7">
              {others.map((p) => (
                <Link key={p.id} to={`/collection/${p.id}`} className="group block">
                  <ArtFrame
                    src={p.image}
                    label={p.name}
                    aspect="aspect-[4/5]"
                    className="transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <p className="mt-3 font-display text-xs uppercase tracking-[0.12em] text-foreground/80 transition-colors group-hover:text-gold sm:text-sm">
                    {p.name}
                  </p>
                </Link>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}

function CertificateNote({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="border-l border-primary/35 pl-4">
      <span className="text-gold/80">{icon}</span>
      <p className="mt-3 font-smallcaps text-[0.62rem] uppercase leading-relaxed tracking-[0.24em] text-muted-foreground">
        {title}
      </p>
    </div>
  );
}
