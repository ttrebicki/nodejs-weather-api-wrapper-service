import { config } from "../config/env.ts";
import client from "../config/redis.ts";
import { LOG_MESSAGES } from "../utils/messages.ts";
import { fetchWeather, type Weather } from "./visual-crossing.ts";

const TTL = 1800; // 30 minutes in seconds

export const getWeather = async (cityName: string): Promise<Weather> => {
  const city = cityName.toLowerCase().trim();
  const cacheKey = `weather:city:${city}`;
  let cached;

  try {
    cached = await client.get(cacheKey);
  } catch (err) {
    console.error(LOG_MESSAGES.cacheReadFailed, err);
  }

  if (cached) {
    console.log(LOG_MESSAGES.cacheHit(city));
    return JSON.parse(cached);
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

  return result;
};
