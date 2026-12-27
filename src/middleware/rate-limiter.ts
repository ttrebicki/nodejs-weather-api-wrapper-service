import { rateLimit } from "express-rate-limit";
import { CLIENT_MESSAGES } from "../utils/messages.ts";

export const rateLimiter = rateLimit({
  windowMs: 900_000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: CLIENT_MESSAGES.rateLimitExceeded },
});
