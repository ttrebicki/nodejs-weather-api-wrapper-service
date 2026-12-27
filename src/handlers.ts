import type { Request, Response } from "express";
import { config } from "./config.ts";
import { fetchWeather } from "./api.ts";
import { LOG_MESSAGES } from "./messages.ts";
import client from "./redis.ts";

const TTL = 1800; // 30 minutes in seconds

export const getCity = async (
  req: Request<{ city: string }>,
  res: Response,
) => {
  const city = req.params.city.toLowerCase().trim();
  const cacheKey = `weather:city:${city}`;
  let cached;

  try {
    cached = await client.get(cacheKey);
  } catch (err) {
    console.error(LOG_MESSAGES.cacheReadFailed, err);
  }

  if (cached) {
    console.log(LOG_MESSAGES.cacheHit(city));
    return res.json(JSON.parse(cached));
  }

  console.log(LOG_MESSAGES.cacheMiss(city));

  const result = await fetchWeather(city, config.apiKey);

  try {
    await client.set(cacheKey, JSON.stringify(result), {
      expiration: { type: "EX", value: TTL },
    });
  } catch (err) {
    console.error(LOG_MESSAGES.cacheSaveFailed, err);
  }

  res.json(result);
};
