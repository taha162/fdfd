import { z } from "zod";

/**
 * Contact form contract, shared by client validation (React Hook Form) and
 * the server action. The database RPC enforces the same limits again —
 * client validation is UX, server validation is the guarantee.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Please keep names under 100 characters."),
  email: z
    .email("Enter a valid email address.")
    .max(254, "This email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "A short subject helps me reply faster.")
    .max(150, "Please keep subjects under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more — at least 10 characters.")
    .max(5000, "Please keep messages under 5000 characters."),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

/** Form payload plus anti-spam metadata (honeypot + fill-time gate). */
export type ContactSubmission = ContactFormInput & {
  company?: string;
  startedAt?: number;
};

export type ContactResult =
  | { status: "success" }
  | { status: "error"; message: string }
  | { status: "unconfigured" };
