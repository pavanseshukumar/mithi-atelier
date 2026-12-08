/** Lead statuses for the owner dashboard, in the order a lead usually moves through them. */
export const leadStatuses = [
  "New Enquiry",
  "Contacted",
  "Consultation Scheduled",
  "Proposal Shared",
  "Follow-up Required",
  "Converted",
  "Closed / Not Proceeding",
] as const;
export type LeadStatus = (typeof leadStatuses)[number];

/** Statuses after which a lead needs no more follow-up. */
export const finishedStatuses: LeadStatus[] = ["Converted", "Closed / Not Proceeding"];

/** Where a lead came from. The design assistant is listed so its leads land in the same place once it is built. */
export const enquirySources = ["Start Your Project form", "Contact form", "Mithi Design Assistant"] as const;
export type EnquirySource = (typeof enquirySources)[number];

/** Business dates are shown and entered in Indian Standard Time, wherever the owner is. */
export const BUSINESS_TZ = "Asia/Kolkata";

/** The short reference a customer sees after submitting, and the owner sees on the lead. */
export const leadRef = (id: string) => `MA-${id.slice(0, 8).toUpperCase()}`;
