import { images } from "./images";

export const home = {
  hero: {
    heading: ["Where Stories", "Become Spaces."],
    text: "Thoughtfully designed interiors that reflect your personality, celebrate your story and make everyday living feel extraordinary.",
    primary: { label: "Start Your Project", href: "/start-your-project" },
    secondary: { label: "Explore Our Work", href: "/portfolio" },
    picture: images.livingLakeView,
  },
  intro: {
    heading: "More Than Spaces. A Reflection of You.",
    paragraphs: [
      "At S.V. MITHI ATELIER, we believe that a home is more than walls, furniture and finishes. It is a reflection of the people who inhabit it — their memories, personalities, traditions and aspirations.",
      "Through thoughtful space planning, carefully curated materials and meaningful design, we create interiors that bring together beauty, functionality and individuality.",
      "Every home has a story. Our purpose is to help yours take shape.",
    ],
    cta: { label: "Discover Our Philosophy", href: "/about" },
    belief: { label: "Our Belief", line: "Every home has a story.", text: "Our purpose is to help yours take shape." },
  },
  projects: {
    heading: "Featured Projects",
    emptyNote: "Case studies are being prepared and will be published here soon.",
  },
  services: {
    heading: "Our Services",
    cta: { label: "Explore Our Services", href: "/services" },
  },
  founder: {
    heading: "The Mind Behind Mithi",
    paragraphs: [
      "Founded by Maidhili Medidi, S.V. MITHI ATELIER brings together technical precision, creative expression and a deep understanding of people.",
      "With a background in Civil Engineering, a Master's in Interior Design and professional experience in residential interiors, Maidhili creates spaces inspired by individual stories, cultures and everyday living.",
      "Her vision is simple: to design spaces that are not only beautiful but truly feel like home.",
    ],
    cta: { label: "Meet the Founder", href: "/about#founder" },
    /** Upload the real portrait in Phase 2; until then a drawn frame is shown, never a stock photo. */
    portrait: null as null | { src: string; alt: string; width: number; height: number },
  },
  online: {
    heading: "Thoughtful Design, Wherever You Call Home.",
    text: "Mithi Online brings personalised interior design to homes across India — through virtual consultations and collaborative design sessions.",
    highlights: [
      "Personalised consultations",
      "Collaborative design development",
      "2D layouts",
      "3D visualisations",
      "Material recommendations",
    ],
    cta: { label: "Discover Mithi Online", href: "/mithi-online" },
    pictures: [
      images.apartmentCorner,
      images.sofaSideTable,
    ],
  },
  quote: {
    house: "Civil Engineering taught me how to build a house.",
    home: "Interior Design taught me how to make it a home.",
    picture: images.livingModern,
  },
  /** CONFIRM WITH THE FOUNDER before launch: her words, quoted. */
  pullQuote: {
    label: "In Her Words",
    text: "Every place I visit leaves a little something in the spaces I design.",
  },
  cta: {
    heading: "Every Home Begins with a Story.",
    text: "Tell us about your space, your aspirations and the way you imagine living. Together, we can create something uniquely yours.",
    button: { label: "Let's Design Your Home", href: "/start-your-project" },
    label: "Begin Your Chapter",
    /** What we ask about first: the three parts of the story a home is drawn from. */
    prompts: [
      { title: "Your Space", text: "The rooms you have, the light they catch and the corners that never quite work." },
      { title: "Your Aspirations", text: "The feeling you want to walk into, and the pieces you could never part with." },
      { title: "The Way You Live", text: "Slow mornings, full tables, quiet reading: the rituals the design should hold." },
    ],
    secondary: { label: "Have a question first?", href: "/contact" },
    notes: ["Personalised consultations", "2D layouts & 3D visualisations", "Online across India"],
    picture: images.livingBeamedArches,
    caption: "Drawn first. Lived in after.",
  },
};
