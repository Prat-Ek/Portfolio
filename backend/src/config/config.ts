import { config } from "dotenv";
config();

export const mongodbConfig = {
  url: process.env.MONGODB_URL,
  name: process.env.MONGODB_NAME,
};
export const appConfig = {
  assetsUrl: process.env.ASSETS_URL,
  jwtSecret: process.env.JWT_SECRET,
  jwtSecretRefresh: process.env.JWT_REFRESH_SECRET,
};

export const smtpConfig = {
  host: process.env.SMTP_HOST ?? "",
  port: Number(process.env.SMTP_PORT ?? 587),
  user: process.env.SMTP_USER ?? "",
  pass: process.env.SMTP_PASS ?? "",
  fromName: process.env.SMTP_FROM_NAME ?? "DevPortfolio",
};