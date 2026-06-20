import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Gold-framed media slot. Shows an image when provided, otherwise an elegant
 * labelled placeholder — reserving space for future artwork / motion assets.
 */
export function ArtFrame({
  src,
  alt,
  label = "Artwork",
  aspect = "aspect-[4/5]",
  className,
}: {
  src?: string | null;
  alt?: string;
  label?: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "gold-frame relative overflow-hidden rounded-lg bg-card",
        aspect,
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? label}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      ) : null}
      {!src && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(70%_60%_at_50%_40%,hsl(var(--cosmic)/0.4),transparent)] text-center">
          <ImageIcon className="h-7 w-7 text-gold/50" />
          <span className="font-smallcaps text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground/70">
            {label}
          </span>
          <span className="text-[0.66rem] italic text-muted-foreground/50">
            Coming soon
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-[hsl(var(--gold)/0.15)]" />
    </div>
  );
}
