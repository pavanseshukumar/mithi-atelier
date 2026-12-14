export const about = {
  intro: {
    heading: "About the Atelier",
    paragraphs: [
      "S.V. MITHI ATELIER is a boutique residential interior design atelier built on the belief that meaningful spaces begin with understanding people.",
      "We bring together thoughtful design, functionality, creativity and personal expression to create homes that feel authentic to the people who live in them.",
      "Inspired by art, nature, materials, cultures and traditions from around the world, our approach balances contemporary elegance with individuality and warmth.",
      "Rather than following a single design style, we explore what makes each client and each home unique.",
    ],
  },
  /** Approved wording (Phase 1.1). */
  founder: {
    heading: "Meet the Founder",
    paragraphs: [
      "With a background in Civil Engineering and a Master's in Interior Design, Maidhili brings together technical understanding, creative intuition and a thoughtful approach to residential interiors.",
      "Her design philosophy is rooted in understanding people, their lifestyles and their stories, creating spaces that are not only beautiful but deeply personal.",
    ],
  },
  story: {
    heading: "Beyond Design — The Founder's Story",
    paragraphs: [
      "Born and raised in the suburbs of Visakhapatnam, Maidhili finds her sense of calm and inspiration by the sea. Her professional journey in Bengaluru shaped her adaptability, creativity and appreciation for diverse cultures.",
      "From the beaches of Goa and the lush Western Ghats to Rajasthan's sand dunes, Switzerland's valleys, Norway's fjords and the vibrant cities of Berlin, Paris, Milan, Rome and London, her travels have shaped the way she experiences spaces, materials and cultures.",
      "These experiences enrich her design perspective, bringing global inspiration into homes while keeping them rooted in the individuality of the people who live in them.",
    ],
    /** The prints of the collage, in the story's order. Each `id` is a place for a picture in picture-slots.ts. */
    journey: [
      { id: "journey-visakhapatnam", place: "Visakhapatnam", note: "Home, by the sea", ratio: "4 / 5" },
      { id: "journey-bengaluru", place: "Bengaluru", note: "Her professional journey", ratio: "1 / 1" },
      { id: "journey-india", place: "Across India", note: "Goa, the Ghats, Rajasthan", ratio: "3 / 2" },
      { id: "journey-fjords", place: "Valleys & fjords", note: "Switzerland, Norway", ratio: "1 / 1" },
      { id: "journey-cities", place: "City to city", note: "Berlin, Paris, Milan, Rome, London", ratio: "3 / 2" },
    ] as const,
  },
  /** In the founder's own voice, signed. */
  personalNote: {
    label: "A Personal Note from the Founder",
    text: "S.V. MITHI ATELIER was born from my desire to connect more personally with clients and create homes that reflect who they are, how they live and what they love.",
  },
  credentialsHeading: "Qualifications & Experience",
  credentials: [
    { label: "BTech in Civil Engineering", detail: "GMR Institute of Technology" },
    { label: "MSc in Interior Design", detail: "JD School of Design" },
    { label: "3+ years", detail: "of professional experience" },
    { label: "Former Senior Interior Designer – Sales", detail: "Livspace" },
    { label: "Sales Excellence Award", detail: "2025" },
    { label: "Multiple Space Transformer Awards", detail: "2024 and 2025" },
  ],
  /** The software she designs with; "kind" says what each tool is. */
  tools: [
    { name: "AutoCAD", kind: "2D drafting" },
    { name: "SketchUp", kind: "3D modelling" },
    { name: "Enscape", kind: "Real-time rendering" },
    { name: "V-Ray", kind: "Photorealistic rendering" },
  ],
  values: [
    {
      title: "Personal Before Beautiful",
      text: "Every home should reflect the personality, lifestyle and aspirations of its inhabitants rather than simply follow design trends.",
    },
    {
      title: "Function Meets Aesthetics",
      text: "Beautiful spaces should also make everyday living effortless, comfortable and intuitive.",
    },
    {
      title: "Rooted in Culture, Open to the World",
      text: "Drawing inspiration from different countries, cultures, art and traditions while respecting each client's identity.",
    },
    {
      title: "Thoughtful in Every Detail",
      text: "Every material, texture, colour and lighting choice should contribute to the overall experience of a space.",
    },
    {
      title: "Designed to Be Lived In",
      text: "Creating homes that are not merely admired but experienced, enjoyed and loved every day.",
    },
  ],
};
