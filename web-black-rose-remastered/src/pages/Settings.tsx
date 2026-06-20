import { Film, Mic, Moon, Music, Sparkles, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useExperience } from "@/experience/ExperienceContext";

/** Experience settings — Music, Motion, Narration, Theme. All wired live. */
export default function Settings() {
  const {
    music,
    motion,
    narration,
    theme,
    toggleMusic,
    toggleMotion,
    toggleNarration,
    setTheme,
  } = useExperience();

  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-36">
      <Embers count={10} />
      <div className="mx-auto max-w-2xl px-5 md:px-8">
        <Reveal className="mb-14 text-center">
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            Tune the Experience
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.16em] sm:text-6xl">
            Settings
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
        </Reveal>

        <div className="space-y-4">
          <Reveal>
            <ToggleRow
              icon={Music}
              title="Music"
              description="Soft ambient cosmic drone throughout the experience."
              enabled={music}
              onToggle={toggleMusic}
            />
          </Reveal>
          <Reveal delay={0.05}>
            <ToggleRow
              icon={Sparkles}
              title="Motion"
              description="Floating embers, slow zoom, and entrance animations."
              enabled={motion}
              onToggle={toggleMotion}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ToggleRow
              icon={Mic}
              title="Narration"
              description="Enable narration controls on poem pages (audio coming soon)."
              enabled={narration}
              onToggle={toggleNarration}
            />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-xl border border-border/50 bg-card/40 p-6">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/60 text-gold">
                  <Film className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-lg uppercase tracking-[0.1em] text-foreground">
                    Theme
                  </h3>
                  <p className="mt-1 text-sm italic text-muted-foreground">
                    Choose the palette for the experience.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <ThemeOption
                      icon={Moon}
                      label="Cosmic"
                      sub="Dark · Gold"
                      active={theme === "cosmic"}
                      onClick={() => setTheme("cosmic")}
                    />
                    <ThemeOption
                      icon={Sun}
                      label="Ivory"
                      sub="Light · Bronze"
                      active={theme === "ivory"}
                      onClick={() => setTheme("ivory")}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="text-[0.76rem] italic text-muted-foreground/60">
            Future: AI narration with male / female voice selection, animated
            artwork, and premium subscriber experiences.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

function ToggleRow({
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border/50 bg-card/40 p-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/60 text-gold">
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex-1">
        <h3 className="font-display text-lg uppercase tracking-[0.1em] text-foreground">
          {title}
        </h3>
        <p className="mt-1 text-sm italic text-muted-foreground">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={`Toggle ${title}`}
        onClick={onToggle}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-300",
          enabled
            ? "border-primary bg-primary/30"
            : "border-border/70 bg-muted/40",
        )}
      >
        <span
          className={cn(
            "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full transition-all duration-300",
            enabled ? "left-[26px] btn-gold gold-glow" : "left-0.5 bg-muted-foreground/70",
          )}
        />
      </button>
    </div>
  );
}

function ThemeOption({
  icon: Icon,
  label,
  sub,
  active,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  sub: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-300",
        active
          ? "border-primary bg-primary/10"
          : "border-border/60 hover:border-primary/50",
      )}
    >
      <Icon className={cn("h-5 w-5", active ? "text-gold" : "text-muted-foreground")} />
      <span>
        <span
          className={cn(
            "block font-display text-sm uppercase tracking-[0.1em]",
            active ? "text-gold" : "text-foreground",
          )}
        >
          {label}
        </span>
        <span className="block font-smallcaps text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
          {sub}
        </span>
      </span>
    </button>
  );
}
