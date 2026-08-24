import express, { Application } from "express"
import router from "./router";
import cors from "cors"
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import path from "path";
import type { NextFunction, Request, Response } from "express";
import "./config/mongodb"
const app: Application = express()
app.use(cors())
const limits = rateLimit({
  windowMs: 5 * 60 * 1000,
  limit: 100,
  legacyHeaders: true,
});

app.use(helmet());
app.use(
  express.json({
    limit: "1mb",
  }),
);
app.use(
  express.urlencoded({
    limit: "1mb",
  }),
);

app.use(limits);

app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "public", "uploads")),
);

app.use(router)


app.use((req, res, next) => {
  next({ code: 404, message: "Resource Not found" });
});

app.use((exception: any, _req: Request, res: Response, _next: NextFunction) => {
  const code = typeof exception?.code === "number" ? exception.code : 500;
  const message = exception?.message ?? "Internal Server Error";
  res.status(code).json({
    data: null,
    message,
    meta: exception?.detail ?? null,
  });
});

export default app