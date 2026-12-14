import { about } from "./about";
import { home } from "./home";
import { images } from "./images";
import { online } from "./online";
import { services } from "./services";
import type { Picture } from "./site";

/** A shape the site crops a picture to, shown as a preview in the dashboard. */
export type Crop = { label: string; ratio: string; shape?: "arch" | "circle" };

/** One place on the site that shows a picture the owner can change. `original` is what it shows until then. */
export type PictureSlot = {
  id: string;
  page: string;
  label: string;
  where: string;
  crops: Crop[];
  /** Narrower pictures look soft here. */
  minWidth: number;
  original: Picture | null;
};

const tall: Crop = { label: "On the site", ratio: "4 / 5" };
const fullScreen: Crop[] = [
  { label: "Computer", ratio: "16 / 9" },
  { label: "Phone", ratio: "9 / 16" },
];
const arch: Crop[] = [{ label: "In the arch", ratio: "3 / 4", shape: "arch" }];

/** Every picture visitors see, apart from the projects. Ids are stored: do not rename them. */
export const pictureSlots: PictureSlot[] = [
  { id: "home-hero", page: "Home", label: "Opening picture", where: "The room behind the carved screen, at the very top", crops: fullScreen, minWidth: 1600, original: home.hero.picture },
  { id: "home-belief", page: "Home", label: "Belief, large picture", where: "Beside “Every home has a story.”", crops: [tall], minWidth: 900, original: images.livingMarbleLounge },
  { id: "home-belief-small", page: "Home", label: "Belief, small picture", where: "To the right of the large one", crops: [{ label: "On the site", ratio: "3 / 4" }], minWidth: 700, original: images.chairPanelledWall },
  { id: "founder", page: "Home", label: "Founder’s portrait", where: "Also on the About page. Without one, a drawn sheet is shown", crops: [tall], minWidth: 900, original: home.founder.portrait },
  { id: "home-online-large", page: "Home", label: "Mithi Online, large picture", where: "In the mood board", crops: [tall], minWidth: 900, original: home.online.pictures[0] },
  { id: "home-online-small", page: "Home", label: "Mithi Online, small picture", where: "In the mood board, lower right", crops: [{ label: "On the site", ratio: "1 / 1" }], minWidth: 700, original: home.online.pictures[1] },
  { id: "closing", page: "Every page", label: "Closing doorway", where: "The room you walk into at the foot of the pages", crops: fullScreen, minWidth: 1600, original: home.cta.picture },
  { id: "about-header", page: "About", label: "Page opening", where: "In the arch beside the title", crops: arch, minWidth: 900, original: images.suiteSeaView },
  ...about.story.journey.map((j) => ({
    id: j.id,
    page: "About",
    label: `Journey: ${j.place}`,
    where: `In the collage beside the founder’s story (${j.note}). Without one, a drawing is shown`,
    crops: [{ label: "In the collage", ratio: j.ratio }],
    minWidth: 600,
    original: null,
  })),
  { id: "services-header", page: "Services", label: "Page opening", where: "In the arch beside the title", crops: arch, minWidth: 900, original: images.diningTeal },
  ...services.map((s) => ({
    id: `service-${s.slug}`,
    page: "Services",
    label: s.title,
    where: "On the Services page and in the home page’s services",
    crops: [tall, { label: "Home, computer", ratio: "1 / 1" }],
    minWidth: 1000,
    original: s.picture,
  })),
  { id: "online-header", page: "Mithi Online", label: "Page opening", where: "In the arch beside the title", crops: [{ label: "In the arch", ratio: "4 / 5", shape: "arch" }], minWidth: 900, original: online.pictures[0] },
  { id: "online-sample", page: "Mithi Online", label: "Material sample", where: "The small circle laid against the arch", crops: [{ label: "In the circle", ratio: "1 / 1", shape: "circle" }], minWidth: 400, original: online.pictures[1] },
  { id: "contact-header", page: "Contact", label: "Page opening", where: "In the arch beside the title", crops: arch, minWidth: 900, original: images.windowIronwork },
];

export const findSlot = (id: string) => pictureSlots.find((s) => s.id === id);
