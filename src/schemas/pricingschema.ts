// schemas/pricingSchema.ts
import { z } from 'zod';

export const pricingFormSchema = z.object({
  email: z.string().email('Invalid email address'),
  coupon: z.string().optional(),
});

export type PricingFormData = z.infer<typeof pricingFormSchema>;
