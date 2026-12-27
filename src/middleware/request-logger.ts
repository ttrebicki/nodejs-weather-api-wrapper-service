import type { RequestHandler } from "express";

export const requestLogger: RequestHandler = (req, _, next) => {
  console.log(req.method, req.url);
  next();
};
