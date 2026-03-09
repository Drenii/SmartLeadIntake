import { z } from "zod"

export const LeadSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  business_name: z.string().optional(),
  industry: z.enum([
    "Healthcare",
    "Real Estate",
    "Legal",
    "Finance",
    "Professional Services",
    "Other"
  ]),
  request: z.string().min(10)
})