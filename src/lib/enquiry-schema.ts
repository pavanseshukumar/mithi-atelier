import { z } from "zod";
import { areaUnits, countryNames } from "@/content/countries";
import { enquiryOptions as o } from "@/content/enquiry";
import { isPhone, isTimeZone } from "@/lib/global";

const optionalText = (max = 200) => z.string().trim().max(max).optional().or(z.literal(""));
/** "+49 15123456789", as toInternational() writes it. */
const phone = z
  .string()
  .min(1, "Enter your phone number")
  .max(24)
  .refine(isPhone, "This number doesn't look right for the country code chosen. Please check both");

export const stepSchemas = {
  about: z.object({
    name: z.string().trim().min(1, "Please enter your full name").max(120),
    email: z.email("Enter a valid email address").max(200),
    phone,
    whatsapp: z.literal("").or(phone).optional(),
    timeZone: z.string().max(60).refine((v) => !v || isTimeZone(v), "Choose a time zone").optional(),
    contactMethod: z.enum(o.contactMethods as [string, ...string[]], { error: "Choose how we should contact you" }),
  }),
  home: z.object({
    country: z.string().refine((v) => countryNames.has(v), "Choose the country your home is in"),
    city: z.string().trim().min(1, "Please enter the city or town").max(80),
    /** A list in India, free text elsewhere; see missingState(). */
    state: optionalText(80),
    propertyType: z.enum(o.propertyTypes as [string, ...string[]], { error: "Choose a property type" }),
    size: z.coerce.number().min(5, "Enter the approximate size").max(1_000_000, "Enter the approximate size").optional().or(z.literal("")),
    sizeUnit: z.enum(areaUnits).optional(),
    bedrooms: optionalText(20),
    propertyStatus: z.enum(o.propertyStatuses as [string, ...string[]], { error: "Choose the property status" }),
  }),
  requirements: z.object({
    requirements: z.array(z.string()).min(1, "Choose at least one requirement"),
    rooms: z.array(z.string()).optional(),
    styles: z.array(z.string()).optional(),
  }),
  budget: z.object({
    // a rupee range or one such as "EUR 30,000–40,000"; the ranges are owner-editable, so the API route checks it
    budget: z.string({ error: "Choose an approximate budget" }).trim().min(1, "Choose an approximate budget").max(80),
    startDate: optionalText(40),
    timeline: optionalText(60),
    scope: optionalText(60),
    notes: optionalText(2000),
  }),
};

/** Indian addresses need a state; many other countries have none to give. */
export const missingState = (country: string, state?: string) => (country === "India" && !state?.trim() ? "Please choose the state" : undefined);

export const enquirySchema = stepSchemas.about
  .extend(stepSchemas.home.shape)
  .extend(stepSchemas.requirements.shape)
  .extend(stepSchemas.budget.shape)
  .extend({
    consent: z.literal(true, { error: "Please agree so that we can contact you about your enquiry" }),
    /** Names and sizes of the attachments, which are sent on their own afterwards. */
    files: z
      .array(z.object({ name: z.string().trim().min(1).max(300), type: z.enum(o.files.accept as [string, ...string[]]), size: z.number().int().min(1).max(o.files.maxBytes) }))
      .max(o.files.maxFiles)
      .optional(),
    /** Idempotency key generated in the browser, so retries do not create duplicates. */
    submissionId: z.uuid(),
    /** Honeypot: must stay empty. */
    website: z.string().max(0).optional(),
  });

export type Enquiry = z.infer<typeof enquirySchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.email("Enter a valid email address"),
  message: z.string().trim().min(10, "Tell us a little more").max(2000),
  consent: z.literal(true, { error: "Please agree so that we can reply" }),
  submissionId: z.uuid(),
  website: z.string().max(0).optional(),
});
