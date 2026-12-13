/** The approved budget ranges (INR). Customers who choose another currency give their own range instead. Shared by the enquiry form, the dashboard, lead records and CSV exports. */
export const defaultBudgets = [
  "₹3–5 Lakhs",
  "₹5–8 Lakhs",
  "₹8–12 Lakhs",
  "₹12–15 Lakhs",
  "₹15–18 Lakhs",
  "₹18–25 Lakhs",
  "₹25–35 Lakhs",
  "Above ₹35 Lakhs",
  "Not decided yet",
];

/** Options for the Start Your Project form. */
export const enquiryOptions = {
  contactMethods: ["Email", "Phone call", "WhatsApp"],
  propertyTypes: ["Apartment", "Villa", "Independent house", "Individual room", "Other"],
  propertyStatuses: [
    "Newly purchased",
    "Under construction",
    "Ready for possession",
    "Existing home",
    "Renovation",
    "Other",
  ],
  requirements: [
    { value: "full-home-interior-design", label: "Full-home interior design" },
    { value: "individual-room-design", label: "Individual room design" },
    { value: "space-planning", label: "Space planning" },
    { value: "2d-technical-drawings", label: "2D technical drawings" },
    { value: "3d-visualisation", label: "3D visualisation" },
    { value: "modular-kitchen", label: "Modular kitchen" },
    { value: "wardrobe-design", label: "Wardrobe design" },
    { value: "material-colour-selection", label: "Material and colour selection" },
    { value: "interior-styling-decor", label: "Interior styling and décor" },
    { value: "renovation-design", label: "Renovation design" },
    { value: "online-design-consultation", label: "Online design consultation" },
    { value: "not-sure", label: "Not sure yet" },
  ],
  rooms: [
    "Living room",
    "Dining",
    "Kitchen",
    "Master bedroom",
    "Bedrooms",
    "Kids' room",
    "Guest room",
    "Pooja room",
    "Study / home office",
    "Bathrooms",
    "Balcony",
    "Foyer / entrance",
    "Utility",
  ],
  styles: [
    "Contemporary",
    "Modern",
    "Minimalist",
    "Traditional Indian",
    "Neo-classical",
    "Scandinavian",
    "Luxury",
    "Japandi",
    "Eclectic",
    "Not sure yet",
  ],
  /**
   * The approved budget ranges. These are the defaults: the owner can change them in the
   * dashboard (Settings), and the live list is read with getBudgetOptions() in
   * src/lib/server/options.ts. Enquiries keep the wording they were submitted with.
   */
  budgets: defaultBudgets,
  timelines: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Flexible"],
  scope: [
    { value: "Design-only services", note: "Design documentation for execution by your own contractors" },
    { value: "Design with execution support", note: "Subject to project location and availability" },
    { value: "Not sure yet", note: "We can discuss the best approach together" },
  ],
  /** A service page's enquiry button preselects these requirements. */
  serviceToRequirements: {
    "residential-interior-design": ["full-home-interior-design"],
    "space-planning-technical-design": ["space-planning", "2d-technical-drawings"],
    "3d-visualisation-rendering": ["3d-visualisation"],
    "modular-storage-design": ["modular-kitchen", "wardrobe-design"],
    "material-curation-styling": ["material-colour-selection", "interior-styling-decor"],
    "renovation-transformation": ["renovation-design"],
    "online-design-consultation": ["online-design-consultation"],
    "mithi-consult": ["online-design-consultation"],
    "mithi-concept": ["space-planning", "3d-visualisation"],
    "mithi-signature": ["full-home-interior-design"],
  } as Record<string, string[]>,
  files: {
    maxFiles: 8,
    maxBytes: 10 * 1024 * 1024,
    accept: ["application/pdf", "image/jpeg", "image/png"],
  },
  thankYou:
    "Thank you for sharing your story with S.V. MITHI ATELIER. We look forward to learning more about your space and exploring how we can bring your vision to life.",
};

export const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];
