export interface IMessage {
  _id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  reply?: string | null;
  repliedAt?: string | null;
  createdAt?: string;
}