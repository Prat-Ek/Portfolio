import z from "zod";

export const ContactDTO = z.object({
  name: z.string().nonempty("Name is required"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().nonempty("Subject is required"),
  message: z.string().nonempty("Message is required"),
});

export type ContactFormType = z.infer<typeof ContactDTO>;