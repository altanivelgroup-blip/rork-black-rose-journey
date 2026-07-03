import type { Act, Poem } from "./types";

/**
 * The Journey — the heart of the experience.
 *
 * Each chapter's poem lives inside its official hero artwork, so `stanzas`
 * stay empty. Drop in `narrationUrl` / `motionUrl` later and the pages
 * update automatically.
 */

function chapter(id: string, title: string, subtitle: string, heroArtwork: string): Poem {
  return {
    id,
    title,
    subtitle,
    stanzas: [],
    artwork: null,
    heroArtwork,
    narrationUrl: null,
    motionUrl: null,
  };
}

export const acts: Act[] = [
  {
    id: "act-i",
    label: "Act I",
    title: "The Descent",
    description:
      "Where the journey begins — a falling into shadow, the first petals loosening from the stem.",
    cover: "/assets/art/act-1.png",
    poems: [
      chapter("all-women", "All Women", "I", "/assets/art/all-women.png"),
      chapter("first-fruit", "First Fruit", "II", "/assets/art/first-fruit.png"),
      chapter("too-young", "Too Young", "III", "/assets/art/too-young.png"),
      chapter("youre-cause", "You're Cause", "IV", "/assets/art/youre-cause.png"),
      chapter("may-flower", "May Flower", "V", "/assets/art/may-flower.png"),
    ],
  },
  {
    id: "act-ii",
    label: "Act II",
    title: "The Remembrance",
    description:
      "In the deep cosmic blue, memory and myth contend. The rose learns its own thorns.",
    cover: "/assets/art/act-2.png",
    poems: [
      chapter(
        "window-of-my-prison-cell",
        "Window of My Prison Cell",
        "VI",
        "/assets/art/window-of-my-prison-cell.png",
      ),
      chapter(
        "more-than-his-story",
        "More Than His Story",
        "VII",
        "/assets/art/more-than-his-story.png",
      ),
      chapter("who-is-god", "Who Is God", "VIII", "/assets/art/who-is-god.png"),
      chapter("success", "Success", "IX", "/assets/art/success.png"),
    ],
  },
  {
    id: "act-iii",
    label: "Act III",
    title: "The Awakening",
    description:
      "Gold returns to the dark. What was broken is gilded; the ebony crown is claimed.",
    cover: "/assets/art/act-3.png",
    poems: [
      chapter(
        "black-man-total-body",
        "Black Man · Total Body",
        "X",
        "/assets/art/black-man-total-body.png",
      ),
      chapter(
        "can-not-kill-me",
        "Can Not Kill Me",
        "XI",
        "/assets/art/can-not-kill-me.png",
      ),
      chapter("time-has-come", "Time Has Come", "XII", "/assets/art/time-has-come.png"),
    ],
  },
  {
    id: "finale",
    label: "Finale",
    title: "Remastered",
    description:
      "The closing movement. Every petal accounted for, the bloom complete and luminous.",
    cover: "/assets/art/finale.png",
    poems: [
      chapter(
        "the-legend-black-rose",
        "The Legend Black Rose",
        "Finale",
        "/assets/art/the-legend-black-rose.png",
      ),
    ],
  },
];

/** Flat ordered list of every poem with its act, for Prev/Next traversal. */
export type JourneyEntry = {
  act: Act;
  poem: Poem;
  /** Global index across the whole journey. */
  index: number;
};

export const journeyFlow: JourneyEntry[] = acts.flatMap((act) =>
  act.poems.map((poem) => ({ act, poem, index: 0 })),
).map((entry, index) => ({ ...entry, index }));

export function findEntry(actId: string, poemId: string): JourneyEntry | undefined {
  return journeyFlow.find((e) => e.act.id === actId && e.poem.id === poemId);
}

export function getAct(actId: string): Act | undefined {
  return acts.find((a) => a.id === actId);
}
