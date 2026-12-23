import { z } from "zod";

export const leadSchema = z.object({
  source: z.enum(["booking", "planner", "faq", "contact"]).optional().default("contact"),
  name: z.string().trim().min(2, "Вкажіть ім'я").max(80),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{9,18}$/, "Невірний номер телефону"),
  topic: z.string().trim().max(80).optional().default(""),
  date: z.string().trim().max(10).optional().default(""),   // YYYY-MM-DD
  period: z.string().trim().max(40).optional().default(""), // e.g. "Morning 9-12"
  message: z.string().trim().max(1500).optional().default(""),
  website: z.string().max(0).optional(), // honeypot
});
export type Lead = z.infer<typeof leadSchema>;
export type LeadInput = z.input<typeof leadSchema>;