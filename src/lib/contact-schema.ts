import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'too_short'),
  email: z.string().email('invalid_email'),
  company: z.string().optional(),
  subject: z.string().min(2, 'too_short'),
  message: z.string().min(10, 'too_short_message'),
  // Honeypot : doit rester vide. Un remplissage indique un bot.
  website: z.string().optional(),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
