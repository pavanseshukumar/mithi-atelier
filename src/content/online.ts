import { images } from "./images";

export const online = {
  name: "MITHI ONLINE",
  tagline: "Thoughtful Design, Wherever You Call Home.",
  heading: "Design Without Boundaries.",
  text: "Experience personalised interior design from the comfort of your home. Through virtual consultations, collaborative design sessions and detailed design documentation, we bring your vision to life, wherever you are in India.",
  offers: [
    "One-to-one virtual consultations",
    "Personalised design concepts",
    "2D layouts and space planning",
    "3D visualisations",
    "Mood boards",
    "Material and colour recommendations",
    "Furniture and décor recommendations",
    "Modular design",
    "Design documentation for local execution",
  ],
  /** The same offers, grouped by the stage of the design they belong to. */
  offerGroups: [
    {
      title: "Consult",
      text: "Understanding you, your home and how you live.",
      items: ["One-to-one virtual consultations", "Personalised design concepts", "Mood boards"],
    },
    {
      title: "Visualise",
      text: "Seeing the space before anything is built.",
      items: ["2D layouts and space planning", "3D visualisations", "Modular design"],
    },
    {
      title: "Specify",
      text: "Every choice set down, ready for execution.",
      items: ["Material and colour recommendations", "Furniture and décor recommendations", "Design documentation for local execution"],
    },
  ],
  /** Short facts under the page's opening. */
  facts: ["Virtual consultations", "2D layouts & 3D visualisations", "Across India"],
  steps: [
    "Submit your project requirements.",
    "Share floor plans, photographs and measurements.",
    "Attend a virtual consultation.",
    "Collaborate on your design concept.",
    "Review and refine the proposed designs.",
    "Receive the agreed final design documentation.",
  ],
  measurementsNote:
    "Accurate site measurements and local verification may be required before execution.",
  cta: { label: "Start Your Online Design Journey", short: "Start Your Journey", href: "/start-your-project?service=online-design-consultation" },
  pictures: [
    images.diningView,
    images.terrazzo,
    images.vanityMirror,
  ],
};
