import type { Act, Poem } from "./types";

/**
 * The Journey — the heart of the experience.
 *
 * Poem `stanzas` are intentionally placeholder text. Replace them, drop in
 * `artwork`, `narrationUrl` and `motionUrl`, and the pages update automatically.
 */

const placeholderStanzas: string[] = [
  "Here the verse will breathe.\nA placeholder waiting for its first true line,\nheld in gold until the poet returns.",
  "Each stanza is a doorway.\nThe room beyond is dark and patient,\nlit only by what is yet to be written.",
  "When the words arrive,\nthis space will remember them —\nand the rose will open in the reader's hands.",
];

function poem(id: string, title: string, subtitle: string, heroArtwork: string | null = null): Poem {
  return {
    id,
    title,
    subtitle,
    stanzas: placeholderStanzas,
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
      poem("i-1", "Threshold", "Opening"),
      poem("i-2", "First Petal", "I", "/assets/art/all-women.png"),
      poem("i-3", "The Falling Dark", "II"),
      poem("i-4", "Ash & Ember", "III"),
    ],
  },
  {
    id: "act-ii",
    label: "Act II",
    title: "The Reckoning",
    description:
      "In the deep cosmic blue, memory and myth contend. The rose learns its own thorns.",
    cover: "/assets/art/act-2.png",
    poems: [
      poem("ii-1", "Tidewater", "IV"),
      poem("ii-2", "The Ocean Remembers", "V"),
      poem("ii-3", "Horizon Line", "VI"),
      poem("ii-4", "Black Is Not Evil", "VII"),
    ],
  },
  {
    id: "act-iii",
    label: "Act III",
    title: "The Becoming",
    description:
      "Gold returns to the dark. What was broken is gilded; the ebony crown is claimed.",
    cover: "/assets/art/act-3.png",
    poems: [
      poem("iii-1", "Ebony Queen", "VIII"),
      poem("iii-2", "Gilded Wound", "IX"),
      poem("iii-3", "Eternal Rose", "X"),
    ],
  },
  {
    id: "finale",
    label: "Finale",
    title: "Remastered",
    description:
      "The closing movement. Every petal accounted for, the bloom complete and luminous.",
    cover: "/assets/art/finale.png",
    poems: [poem("f-1", "Coda", "Finale"), poem("f-2", "The Rose Remastered", "Envoi")],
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
