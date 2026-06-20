import { Embers } from "@/components/Embers";
import { Reveal } from "@/components/Reveal";
import { RoseMark } from "@/components/Layout";
import { aboutSections } from "@/content";

/** About — author, history, this edition, the journey, future vision. */
export default function About() {
  return (
    <div className="relative min-h-screen pb-24 pt-28 md:pt-36">
      <Embers count={12} />
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Reveal className="mb-16 text-center">
          <RoseMark className="mx-auto mb-6 h-9 w-9 text-gold" />
          <p className="mb-4 font-smallcaps text-[0.7rem] uppercase tracking-[0.45em] text-gold/80">
            The Mythology
          </p>
          <h1 className="gold-gradient-text font-display text-4xl font-bold uppercase tracking-[0.16em] sm:text-6xl">
            About
          </h1>
          <div className="gold-hairline mx-auto my-7 w-40" />
        </Reveal>

        <div className="space-y-16">
          {aboutSections.map((section, i) => (
            <Reveal key={section.id} delay={i * 0.05}>
              <section className="relative">
                <div className="mb-4 flex items-center gap-4">
                  <span className="font-display text-2xl text-gold/50">{section.label}</span>
                  <div className="gold-hairline flex-1" />
                </div>
                <h2 className="font-display text-2xl uppercase tracking-[0.12em] text-foreground sm:text-3xl">
                  {section.title}
                </h2>
                <div className="mt-5 space-y-4">
                  {section.body.map((p, j) => (
                    <p key={j} className="text-lg leading-relaxed text-foreground/80">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
