/**
 * DRAFT privacy policy, from the owner's text. It must describe how this website really works, so
 * update it together with the code. Set `reviewed` to true once the owner (ideally with legal advice)
 * has approved it: that removes the draft notices and lets search engines list the page.
 *
 * Not included, because this site does not do these things yet. Add a section when one goes live:
 *  - the Mithi Design Assistant (which AI provider receives the messages, and that they are kept with the enquiry).
 */
export const privacy = {
  reviewed: false,
  /** Shown under the title once the policy is reviewed, e.g. "In effect from 1 January 2027". */
  updated: "",
  motto: "Your story, kept with care.",
  intro:
    "This policy explains what information S.V. MITHI ATELIER collects through this website, why we collect it and how it is stored and processed. It describes how the website actually works today.",
  draftNotice: "Draft policy — pending owner review before public launch.",
  draftIntro: "It has not yet been reviewed by a legal professional and does not claim compliance with any specific data protection law.",
  /** Where privacy requests go. */
  email: "svmithi.atelier@gmail.com",
  /** {email} and {contact} become links. */
  sections: [
    {
      heading: "Information we collect",
      body: [
        "When you submit a project enquiry, we collect the details you choose to share: your name; your email address, phone and/or WhatsApp number and preferred contact method; your time zone (filled in from your browser, and you can change or clear it); the country, city and state or region of your home; your property's type, status, approximate size and number of bedrooms; your design requirements, rooms, style preferences, approximate budget, expected start, timeline and the type of support you prefer; any additional notes; and any documents you upload (PDF, JPG or PNG). We can only receive an enquiry once you have given your consent, and we record the date and time it was sent. If you use the contact form, we store your name, email address and message.",
        "Please do not share passwords, banking or payment details, identity numbers or other sensitive information.",
        "Our servers briefly use your IP address in memory to limit automated abuse. It is not stored with your enquiry.",
      ],
    },
    {
      heading: "Why we collect it",
      body: [
        "We use your information only to understand your project, respond to your enquiry, schedule consultations, prepare a personalised proposal and communicate with you about your project. We do not sell your information and we do not subscribe you to marketing communications.",
      ],
    },
    {
      heading: "Customer document storage",
      body: [
        "Documents you upload are kept in private storage. They have no public link and can be opened only by the atelier through a secured, sign-in protected owner dashboard.",
      ],
    },
    {
      heading: "Service providers",
      body: [
        "The website, enquiry records and uploaded documents are hosted on Netlify, which processes data on our behalf only as needed to deliver these services. When you send an enquiry or message, its details are emailed to the atelier and a short confirmation is emailed to you; these emails are handled by Google (Gmail). Uploaded documents are not attached to them. Customers do not need an account to use this website.",
      ],
    },
    {
      heading: "International access",
      body: [
        "Our founder may access and manage enquiries remotely from outside India, including from Germany. By submitting an enquiry, you acknowledge that your information may be accessed from outside India for the purpose of responding to you.",
      ],
    },
    {
      heading: "Data retention",
      body: [
        "We keep enquiry information and uploaded documents for up to 6 months after our last contact with you, after which they are deleted — unless we are working together on an active project, in which case we keep what is needed for that project.",
      ],
    },
    {
      heading: "Deletion requests and your choices",
      body: [
        "You may ask us at any time to access, correct or delete the information you have shared, or to stop contacting you. Email {email} with the email address or phone number you used. When an enquiry is deleted, the enquiry record, our private notes and any uploaded documents are removed.",
      ],
    },
    {
      heading: "Cookies and local storage",
      body: [
        "We do not use advertising or tracking cookies. While you fill in a project enquiry, your answers are saved in your own browser's local storage so that you can come back to them; they are cleared once the enquiry is sent, or when you clear your browser's data. Uploaded documents are not saved there. Your browser's session storage remembers, for the current visit only, that you have seen the opening animation. The owner dashboard uses an essential sign-in cookie for the owner only.",
      ],
    },
    {
      heading: "Contact",
      body: ["For privacy questions or requests, email {email} or use the {contact} of this website."],
    },
  ],
};
