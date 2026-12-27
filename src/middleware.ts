import type { NextFunction, Request, RequestHandler, Response } from "express";
import { rateLimit } from "express-rate-limit";
import { FriendlyError } from "./errors.ts";
import { CLIENT_MESSAGES } from "./messages.ts";

export const requestLogger: RequestHandler = (req, _, next) => {
  console.log(req.method, req.url);
  next();
};

export const notFoundHandler: RequestHandler = (_, res) => {
  res.status(404).json({ error: CLIENT_MESSAGES.notFound });
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error(err);

  if (err instanceof FriendlyError) {
    res.status(err.status).json({ error: err.message });
    return;
  }

  // Malformed URIs, e.g. /weather/%ZZ
  if (err instanceof URIError) {
    res.status(400).json({ error: CLIENT_MESSAGES.invalidUrl });
    return;
  }

  res.status(500).json({ error: CLIENT_MESSAGES.internalError });
};

export const rateLimiter = rateLimit({
  windowMs: 900_000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: CLIENT_MESSAGES.rateLimitExceeded },
});
