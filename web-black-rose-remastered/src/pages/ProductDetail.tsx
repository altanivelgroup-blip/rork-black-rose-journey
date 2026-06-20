import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";

import { Embers } from "@/components/Embers";
import { ArtFrame } from "@/components/ArtFrame";
import { getProduct, founderProducts } from "@/content";

/** Founder's Collection product detail with a reserved checkout area. */
export default function ProductDetail() {
  const { productId = "" } = useParams();
  const product = getProduct(productId);

  if (!product) return <Navigate to="/collection" replace />;

  const others = founderProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-32">
      <Embers count={10} />
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Link
          to="/collection"
          className="mb-10 inline-flex items-center gap-2 font-smallcaps text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" /> Founder's Collection
        </Link>

        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <ArtFrame src={product.image} label={product.name} aspect="aspect-[4/5]" />

          <div className="md:pt-4">
            <p className="font-smallcaps text-xs uppercase tracking-[0.4em] text-gold/80">
              Collection 001
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-wide text-foreground sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg italic text-muted-foreground">{product.tagline}</p>
            <div className="gold-hairline my-7 w-32" />
            <p className="text-lg leading-relaxed text-foreground/85">
              {product.description}
            </p>

            <p className="mt-8 font-display text-3xl text-gold">{product.price}</p>

            {/* Reserved checkout area */}
            <button
              type="button"
              disabled
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full border border-border/70 bg-card/40 px-7 py-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground sm:w-auto"
            >
              <Lock className="h-4 w-4 text-gold/70" />
              Checkout Coming Soon
            </button>
            <p className="mt-3 text-[0.72rem] italic text-muted-foreground/60">
              Secure checkout will be enabled in a future release.
            </p>
          </div>
        </div>

        {others.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-6 font-display text-sm uppercase tracking-[0.3em] text-gold/80">
              More from the Collection
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {others.map((p) => (
                <Link key={p.id} to={`/collection/${p.id}`} className="group block">
                  <ArtFrame
                    src={p.image}
                    label={p.name}
                    aspect="aspect-[4/5]"
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <p className="mt-2 font-display text-xs uppercase tracking-[0.12em] text-foreground/80 group-hover:text-gold sm:text-sm">
                    {p.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
