import { z } from "zod";

// Booking form validation schema
export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" })
    .regex(/^[a-zA-Z\s'-]+$/, { message: "Name contains invalid characters" }),
  phone: z
    .string()
    .trim()
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(15, { message: "Phone number must be less than 15 digits" })
    .regex(/^\+?[0-9\s-]+$/, { message: "Invalid phone number format" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" })
    .optional()
    .or(z.literal("")),
  model: z
    .string()
    .trim()
    .min(1, { message: "Please select a Vespa model" }),
  date: z
    .string()
    .min(1, { message: "Please select a date" })
    .refine((val) => {
      const selectedDate = new Date(val);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, { message: "Date must be today or in the future" }),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

// Sanitize input to prevent XSS
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, "") // Remove angle brackets
    .replace(/javascript:/gi, "") // Remove javascript protocol
    .replace(/on\w+=/gi, "") // Remove event handlers
    .trim();
};

// Validate and sanitize form data
export const validateBookingForm = (data: Record<string, string>) => {
  const sanitizedData = {
    name: sanitizeInput(data.name || ""),
    phone: sanitizeInput(data.phone || ""),
    email: sanitizeInput(data.email || ""),
    model: sanitizeInput(data.model || ""),
    date: sanitizeInput(data.date || ""),
  };

  return bookingSchema.safeParse(sanitizedData);
};
