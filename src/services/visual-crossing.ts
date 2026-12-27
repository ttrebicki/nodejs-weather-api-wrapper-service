import { z } from "zod";
import { config } from "../config/env.ts";
import {
  CityNotFoundError,
  WeatherError,
  WeatherTimeoutError,
  WeatherUnavailableError,
} from "../utils/errors.ts";
import { LOG_MESSAGES } from "../utils/messages.ts";

const WeatherSchema = z.object({
  resolvedAddress: z.string(),
  currentConditions: z.object({
    temp: z.number(),
    conditions: z.string(),
  }),
});

export const fetchWeather = async (city: string, apiKey: string) => {
  try {
    const signal = AbortSignal.timeout(5000);
    const response = await fetch(
      config.apiUrl +
        `/${encodeURIComponent(city)}/today?unitGroup=metric&include=current&key=${apiKey}`,
      { signal },
    );

    // Only case we can get 400 by design of this app is when the city is not found
    if (response.status === 400) {
      throw new CityNotFoundError(
        LOG_MESSAGES.weatherHttpError(response.status),
      );
    }

    if (!response.ok) {
      throw new WeatherUnavailableError(
        LOG_MESSAGES.weatherHttpError(response.status),
      );
    }

    const json = await response.json();
    const data = WeatherSchema.parse(json);

    return {
      city: data.resolvedAddress,
      temperature: data.currentConditions.temp,
      description: data.currentConditions.conditions,
    };
  } catch (err) {
    if (err instanceof WeatherError) {
      throw err;
    }

    if (err instanceof Error && err.name === "TimeoutError") {
      throw new WeatherTimeoutError(LOG_MESSAGES.weatherTimeout, { cause: err });
    }

    throw new WeatherUnavailableError(LOG_MESSAGES.weatherFetchFailed, {
      cause: err,
    });
  }
};

export type Weather = Awaited<ReturnType<typeof fetchWeather>>;
