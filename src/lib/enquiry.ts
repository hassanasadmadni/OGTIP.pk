import { z } from "zod";

export const INTERESTS = [
  "LPG",
  "Oil & Gas",
  "Technical",
  "HSE & Safety",
  "Professional Development",
  "Corporate Training",
  "Consultancy",
  "Petroleum Retail Safety",
] as const;

export type Interest = (typeof INTERESTS)[number];

export const enquirySchema = z.object({
  first_name: z.string().trim().min(1, "Please enter your first name").max(80),
  last_name: z.string().trim().min(1, "Please enter your last name").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(25)
    .regex(/^[+\d][\d\s-]{6,24}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  organization: z.string().trim().max(150).optional(),
  interest: z.enum(INTERESTS, { message: "Please choose an area of interest" }),
  message: z.string().trim().max(2000).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
