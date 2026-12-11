// Text is verbatim from docs/content/copy.md (Bestiary); only the field-ending periods are dropped.
export interface Creature {
  id: string;
  name: string;
  kind: string;
  origin: string;
  threat: 'Lamp' | 'Ember' | 'Dark';
  line: string;
  img: string;
  imgSmall: string;
  alt: string;
}

export const creatures: Creature[] = [
  {
    id: 'tidemother',
    name: 'The Tidemother',
    kind: "the Tide's core, or one of them",
    origin: 'first seen 2093, rising off the Salt Reach during a lamp failure',
    threat: 'Dark',
    line: 'It looked straight past the city at the light.',
    img: 'tidemother',
    imgSmall: 'tidemother-900',
    alt: 'A vast drowned face in the dark, one pale eye open, green light running in its cracks.',
  },
  {
    id: 'gaunt-choir',
    name: 'Gaunt Choir',
    kind: 'tall mimic, three metres or more',
    origin: "the drowned crews of Kessler Deep, if the Watch's guess is right",
    threat: 'Dark',
    line: "It called me in my mother's voice. All six mouths at once.",
    img: 'gaunt-choir',
    imgSmall: 'gaunt-choir-600',
    alt: 'A starved grey figure, stooped and long-fingered, with a column of mouths down its chest.',
  },
  {
    id: 'wickmoth',
    name: 'Wickmoth',
    kind: 'giant moth, four-metre span',
    origin: 'bred in the fog above the open sea; drawn to lamp rooms',
    threat: 'Ember',
    line: 'The dust off its wings puts a flame out like a hand closing.',
    img: 'wickmoth',
    imgSmall: 'wickmoth-900',
    alt: 'A huge grey moth with its wings spread, shedding dust.',
  },
  {
    id: 'saltjaw',
    name: 'Saltjaw',
    kind: 'amphibious wall-climber',
    origin: 'harbour seals, probably, three generations into the Tide',
    threat: 'Ember',
    line: 'They come up the sea wall at low water. Listen for claws on stone.',
    img: 'saltjaw',
    imgSmall: 'saltjaw-600',
    alt: 'A wet, scaled amphibian reared up on its hind legs, claws raised to climb.',
  },
  {
    id: 'hollow-warden',
    name: 'Hollow Warden',
    kind: 'a diving suit with something inside',
    origin: 'salvage divers who went under the Tide and came back up',
    threat: 'Dark',
    line: "Nobody's behind the glass, just that green light.",
    img: 'hollow-warden',
    imgSmall: 'hollow-warden-600',
    alt: 'A barnacled brass diving suit with green light where the face should be and a bone claw for one hand.',
  },
  {
    id: 'rustcrown',
    name: 'Rustcrown',
    kind: 'scavenger, pack animal',
    origin: 'feral dogs of the dead towns; they dress themselves in what the towns left behind',
    threat: 'Lamp',
    line: "Keep your lamp lit and they'll circle till dawn. Let it gutter and they won't.",
    img: 'rustcrown',
    imgSmall: 'rustcrown-700',
    alt: 'A hairless, many-eyed dog wearing a crown of rusted rods and a cape of corrugated tin.',
  },
];

export const litLamps = (t: Creature['threat']) => ({ Lamp: 1, Ember: 2, Dark: 3 })[t];
