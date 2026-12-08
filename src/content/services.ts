import type { Picture } from "./site";
import { images } from "./images";

export type Service = {
  slug: string;
  title: string;
  short: string; // one line for the home page
  description: string;
  includes: string[];
  note?: string;
  picture: Picture;
};

export const services: Service[] = [
  {
    slug: "residential-interior-design",
    title: "Residential Interior Design",
    short: "Complete homes and individual rooms, designed around the way you live.",
    description:
      "Thoughtfully designed homes that reflect your personality, lifestyle and aspirations. From complete residences to individual rooms, we bring together functionality, comfort and timeless aesthetics.",
    includes: [
      "Full-home interior design",
      "Apartment interiors",
      "Villa interiors",
      "Independent house interiors",
      "Living room design",
      "Bedroom design",
      "Dining room design",
      "Individual room design",
      "Personalised interior concepts",
    ],
    picture: images.livingOpenTerrace,
  },
  {
    slug: "space-planning-technical-design",
    title: "Space Planning & Technical Design",
    short: "Intelligent layouts and drawings that make every square foot count.",
    description:
      "Making every square foot meaningful through intelligent layouts, functional planning and detailed technical drawings that translate design concepts into practical solutions.",
    includes: [
      "2D floor plans",
      "Furniture layouts",
      "Space optimisation",
      "Circulation planning",
      "Furniture and modular drawings",
      "Interior lighting layouts",
      "Interior ceiling concepts",
      "Interior technical documentation",
    ],
    note: "Technical deliverables are agreed according to the project scope. Structural, electrical engineering and other regulated technical work must be reviewed by appropriately qualified local professionals where required.",
    picture: images.kitchenIslandOpen,
  },
  {
    slug: "3d-visualisation-rendering",
    title: "3D Visualisation & Rendering",
    short: "See your home — materials, light and furniture — before it is built.",
    description:
      "Experience your future home before it takes shape. Our detailed 3D visualisations help you explore materials, colours, furniture and lighting with greater clarity and confidence.",
    includes: [
      "3D interior modelling",
      "Photorealistic renders",
      "Material visualisation",
      "Colour exploration",
      "Furniture visualisation",
      "Lighting visualisation",
      "Design alternatives",
    ],
    picture: images.loungeDarkGold,
  },
  {
    slug: "modular-storage-design",
    title: "Modular & Storage Design",
    short: "Kitchens, wardrobes and storage shaped around your everyday rituals.",
    description:
      "Personalised kitchen, wardrobe and storage solutions that balance everyday functionality with refined aesthetics, designed around the way you live.",
    includes: [
      "Modular kitchen design",
      "Wardrobe design",
      "Walk-in wardrobe concepts",
      "TV and entertainment units",
      "Utility storage",
      "Display units",
      "Custom storage concepts",
      "Modular furniture design",
    ],
    picture: images.wardrobeLit,
  },
  {
    slug: "material-curation-styling",
    title: "Material Curation & Interior Styling",
    short: "Materials, colour, art and objects that give a home its character.",
    description:
      "Bringing character and warmth into spaces through carefully selected materials, colour palettes, textures, furniture, artwork and decorative elements.",
    includes: [
      "Material selection",
      "Colour consultation",
      "Mood boards",
      "Finish recommendations",
      "Furniture curation",
      "Artwork recommendations",
      "Lighting selection",
      "Soft furnishings",
      "Décor and accessories",
      "Interior styling",
    ],
    picture: images.consoleStyled,
  },
  {
    slug: "renovation-transformation",
    title: "Renovation & Space Transformation",
    short: "New life for familiar spaces, from a single room to a whole home.",
    description:
      "Reimagining existing spaces to better reflect your evolving lifestyle. Whether it is a single room or an entire home, we explore thoughtful ways to bring new life into familiar spaces.",
    includes: [
      "Renovation design",
      "Existing space redesign",
      "Home refresh",
      "Layout improvements",
      "Furniture upgrades",
      "Material and finish upgrades",
      "Individual room transformations",
    ],
    picture: images.kitchenWhite,
  },
];

export type Package = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  includes: string[];
  bestFor: string;
  price: string | null; // hidden while null
  visible: boolean;
  /** Set apart as the atelier's signature offer. */
  featured?: boolean;
};

export const packages: Package[] = [
  {
    slug: "mithi-consult",
    name: "MITHI CONSULT",
    tagline: "Clarity for Your Space.",
    summary: "Designed for clients seeking professional guidance before making design decisions.",
    includes: [
      "One-to-one online consultation",
      "Design direction and recommendations",
      "Layout suggestions",
      "Colour and material guidance",
      "Furniture and styling advice",
    ],
    bestFor: "Best suited for early-stage planning and specific design concerns.",
    price: null,
    visible: true,
  },
  {
    slug: "mithi-concept",
    name: "MITHI CONCEPT",
    tagline: "From Imagination to Vision.",
    summary: "Designed for clients who want to visualise their space before proceeding with execution.",
    includes: [
      "Detailed client brief",
      "Space planning",
      "Furniture layout",
      "Concept development",
      "Mood boards",
      "Colour and material palette",
      "3D visualisations",
    ],
    bestFor: "Best suited for individual rooms, new homes and renovations.",
    price: null,
    visible: true,
  },
  {
    slug: "mithi-signature",
    name: "MITHI SIGNATURE",
    tagline: "Your Story, Thoughtfully Designed.",
    summary: "A comprehensive interior design experience from initial concepts to detailed design documentation.",
    includes: [
      "Personalised design consultation",
      "Complete interior concept",
      "Detailed 2D layouts",
      "Photorealistic 3D visualisations",
      "Modular and furniture design",
      "Agreed technical drawings",
      "Material and finish specifications",
      "Lighting recommendations",
      "Styling recommendations",
    ],
    bestFor: "Best suited for full-home interiors and comprehensive residential projects.",
    price: null,
    visible: true,
    featured: true,
  },
];

export const packagesNote =
  "All final deliverables, fees and timelines are determined individually for each project.";
