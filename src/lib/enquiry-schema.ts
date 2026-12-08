import { z } from "zod";
import { enquiryOptions as o } from "@/content/enquiry";

const optionalText = (max = 200) => z.string().trim().max(max).optional().or(z.literal(""));
const indianMobile = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|0091|91(?=\d{10}$)|0)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"));

export const stepSchemas = {
  about: z.object({
    name: z.string().trim().min(2, "Please enter your full name").max(120),
    email: z.email("Enter a valid email address").max(200),
    phone: indianMobile,
    whatsapp: z.union([z.literal(""), indianMobile]).optional(),
    contactMethod: z.enum(o.contactMethods as [string, ...string[]], { error: "Choose how we should contact you" }),
  }),
  home: z.object({
    city: z.string().trim().min(2, "Please enter your city").max(80),
    state: z.string().trim().min(2, "Please choose your state").max(80),
    propertyType: z.enum(o.propertyTypes as [string, ...string[]], { error: "Choose a property type" }),
    size: z.coerce.number().int().min(50, "Approximate size in sq ft").max(100000).optional().or(z.literal("")),
    bedrooms: optionalText(10),
    propertyStatus: z.enum(o.propertyStatuses as [string, ...string[]], { error: "Choose the property status" }),
  }),
  requirements: z.object({
    requirements: z.array(z.string()).min(1, "Choose at least one requirement"),
    rooms: z.array(z.string()).optional(),
    styles: z.array(z.string()).optional(),
  }),
  budget: z.object({
    // the list is owner-editable, so the API route checks the choice against the current options
    budget: z.string({ error: "Choose an approximate budget" }).trim().min(1, "Choose an approximate budget").max(80),
    startDate: optionalText(40),
    timeline: optionalText(60),
    scope: optionalText(60),
    notes: optionalText(2000),
  }),
};

export const enquirySchema = stepSchemas.about
  .extend(stepSchemas.home.shape)
  .extend(stepSchemas.requirements.shape)
  .extend(stepSchemas.budget.shape)
  .extend({
    consent: z.literal(true, { error: "Please agree so that we can contact you about your enquiry" }),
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
