import { Volume2, VolumeX } from "lucide-react";

import { cn } from "@/lib/utils";
import { useExperience } from "@/experience/ExperienceContext";

/** Floating ambient-music toggle. Plays the looping ambient background track. */
export function MusicToggle({ className }: { className?: string }) {
  const { music, toggleMusic } = useExperience();

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-pressed={music}
      aria-label={music ? "Mute ambient music" : "Play ambient music"}
      className={cn(
        "group flex items-center gap-2 rounded-full border border-border/70 bg-background/40 px-3.5 py-2 backdrop-blur-md transition-all hover:border-primary/60 hover:bg-background/60",
        className,
      )}
    >
      <span className="relative flex h-4 w-4 items-center justify-center text-gold">
        {music ? (
          <Volume2 className="h-4 w-4 animate-shimmer" />
        ) : (
          <VolumeX className="h-4 w-4 opacity-70" />
        )}
      </span>
      <span className="font-smallcaps text-[0.62rem] uppercase tracking-luxe text-muted-foreground group-hover:text-foreground">
        {music ? "Sound On" : "Sound Off"}
      </span>
    </button>
  );
}
