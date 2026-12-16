import { images } from "./images";
import { drive, type Picture } from "./site";

/** A word for a blank in the closing sentence. */
type Choice = { value: string; text: string; picture?: Picture };

export const home = {
  hero: {
    heading: ["Where Stories", "Become Spaces."],
    text: "Thoughtfully designed interiors that reflect your personality, celebrate your story and make everyday living feel extraordinary.",
    primary: { label: "Start Your Project", href: "/start-your-project" },
    secondary: { label: "Explore Our Work", href: "/portfolio" },
    /** Served from Google Drive by its link; keep the file shared as "Anyone with the link". */
    picture: drive("1QAYJk83JmN8c3-582HgxFSWG2A2x5bzJ", 1672, 941, "A sunlit living room with a cream corner sofa, a round wooden coffee table, a cane sideboard and a paper lantern"),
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
  /**
   * Kind words from clients. SAMPLE CONTENT: these five are stand-ins written to show the layout.
   * While `sample` is true the section carries a "Sample" tag; replace them with real, approved
   * words (with the client's permission to publish) and set `sample` to false.
   */
  testimonials: {
    label: "Kind Words",
    heading: "Beautiful Connections",
    text: "Every home has a story. Hear from the people who became part of ours.",
    sample: true,
    items: [
      {
        quote: "Our apartment finally feels like us. Every corner holds something that matters to our family, and the living room has become the place everyone gathers.",
        name: "Ananya & Rohit",
        place: "Hyderabad",
        project: "3BHK apartment",
      },
      {
        quote: "Working online felt effortless. The 3D views showed us exactly how the light would fall, so there were no surprises when the carpenters finished.",
        name: "Priya S.",
        place: "Bengaluru",
        project: "Mithi Online",
      },
      {
        quote: "She listened to how we cook and live before drawing a single line. The kitchen works so well that I can't remember how we managed before.",
        name: "Lakshmi R.",
        place: "Visakhapatnam",
        project: "Modular kitchen",
      },
      {
        quote: "We wanted to keep my grandmother's furniture and still have a modern home. The design brought both together beautifully.",
        name: "Karthik M.",
        place: "Chennai",
        project: "Home renovation",
      },
      {
        quote: "Calm, thoughtful and always patient with our changes. Our bedroom is now the quietest, most restful room we have ever had.",
        name: "Meera & Arjun",
        place: "Pune",
        project: "Bedroom & wardrobes",
      },
    ],
  },
  /** The founder's signature line (approved), in two halves for the quote scene. Also set on About. */
  quote: {
    first: "Every place I visit leaves a little something",
    second: "in the spaces I design.",
    label: "In Her Words",
    picture: images.livingModern,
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
    picture: images.suiteSeaView,
    caption: "Drawn first. Lived in after.",
    /**
     * The "Finish the Sentence" option. Each `value` is the enquiry form's own wording (content/enquiry),
     * so a choice made here arrives in the form; `text` is how it reads in the sentence.
     */
    sentence: {
      lead: "How does yours?",
      carried: "We'll fill these into your enquiry for you.",
      blanks: {
        style: {
          legend: "The style",
          placeholder: "beautiful",
          options: [
            { value: "Contemporary", text: "contemporary" },
            { value: "Minimalist", text: "minimalist" },
            { value: "Traditional Indian", text: "traditional Indian" },
            { value: "Neo-classical", text: "neo-classical" },
            { value: "Scandinavian", text: "Scandinavian" },
            { value: "Japandi", text: "Japandi" },
            { value: "Eclectic", text: "eclectic" },
          ] as Choice[],
        },
        room: {
          legend: "The room",
          placeholder: "room",
          options: [
            { value: "Living room", text: "living room", picture: images.livingMarbleLounge },
            { value: "Kitchen", text: "kitchen", picture: images.kitchenIslandOpen },
            { value: "Dining", text: "dining room", picture: images.diningTeal },
            { value: "Master bedroom", text: "master bedroom", picture: images.windowIronwork },
            { value: "Kids' room", text: "kids' room" },
            { value: "Pooja room", text: "pooja room" },
            { value: "Study / home office", text: "home office" },
          ] as Choice[],
        },
        home: {
          legend: "The home",
          placeholder: "home",
          options: [
            { value: "Apartment", text: "apartment" },
            { value: "Villa", text: "villa" },
            { value: "Independent house", text: "independent house" },
          ] as Choice[],
        },
      },
    },
    /** The "Pick a Room" option. `room` is the enquiry form's own wording. */
    rooms: {
      heading: "Where Does Your Story",
      headingEnd: "Begin?",
      text: "Choose the room you think about most. We'll start the conversation there.",
      whole: "Thinking of the whole home?",
      list: [
        { room: "Living room", label: "Living room", picture: images.livingMarbleLounge, focus: "50% 50%" },
        { room: "Kitchen", label: "Kitchen", picture: images.kitchenIslandOpen, focus: "50% 50%" },
        { room: "Dining", label: "Dining room", picture: images.diningTeal, focus: "50% 50%" },
        { room: "Master bedroom", label: "Bedroom", picture: images.windowIronwork, focus: "50% 50%" },
        { room: "Bathrooms", label: "Bathroom", picture: images.vanityMirror, focus: "50% 50%" },
      ],
    },
  },
};
