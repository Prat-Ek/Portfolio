import { type Request, type Response, type NextFunction } from "express";

export default function errorHandling(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  let code = error.code || 500;
  let detail = error.details || error.detail || null;
  let msg = error.message || "Internal server error";

  // TODO: finetune
  // console.log(error)
  if (error.name === "MongoServerError") {
    code = 400;
    msg = "DB error";

    // unique failed
    if (+error.code === 11000) {
      msg = "Validation failed";
      detail = {} as Record<string, string>;

      Object.keys(error.keyPattern).map((key: string) => {
        detail[key] = `${key} should be unique`;
      });
    }

    // another db failed error case
  }
  res.status(code).json({
    data: detail,
    message: msg,
    meta: null,
  });
}
