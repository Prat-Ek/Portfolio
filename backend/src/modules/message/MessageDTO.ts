import { z } from "zod";

export const MessageDTO = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Enter a valid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

export type MessageDTOType = z.infer<typeof MessageDTO>;

export const ReplyDTO = z.object({
  reply: z.string().min(1, "Reply text is required"),
});

export type ReplyDTOType = z.infer<typeof ReplyDTO>;