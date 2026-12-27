import type { NextFunction, Request, RequestHandler, Response } from "express";
import {
  CityNotFoundError,
  WeatherTimeoutError,
  WeatherUnavailableError,
} from "../utils/errors.ts";
import { CLIENT_MESSAGES } from "../utils/messages.ts";

export const notFoundHandler: RequestHandler = (_, res) => {
  res.status(404).json({ error: CLIENT_MESSAGES.notFound });
};

const getErrorResponse = (err: unknown) => {
  if (err instanceof CityNotFoundError) {
    return { status: 404, message: CLIENT_MESSAGES.notFound };
  }

  if (err instanceof WeatherTimeoutError) {
    return { status: 504, message: CLIENT_MESSAGES.weatherTimeout };
  }

  if (err instanceof WeatherUnavailableError) {
    return { status: 502, message: CLIENT_MESSAGES.weatherUnavailable };
  }

  // Malformed URIs, e.g. /weather/%ZZ
  if (err instanceof URIError) {
    return { status: 400, message: CLIENT_MESSAGES.invalidUrl };
  }

  return { status: 500, message: CLIENT_MESSAGES.internalError };
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error(err);

  const { status, message } = getErrorResponse(err);
  res.status(status).json({ error: message });
};
