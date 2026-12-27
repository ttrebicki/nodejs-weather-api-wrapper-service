import { z } from "zod";
import { config } from "../config/env.ts";
import { FriendlyError } from "../utils/errors.ts";
import { CLIENT_MESSAGES, LOG_MESSAGES } from "../utils/messages.ts";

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

    if (!response.ok) {
      // Only case we can get 400 by design of this app is when the city is not found
      throw new FriendlyError(
        response.status === 400 ? 404 : 502,
        response.status === 400
          ? CLIENT_MESSAGES.notFound
          : CLIENT_MESSAGES.weatherUnavailable,
        { cause: new Error(LOG_MESSAGES.weatherHttpError(response.status)) },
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
    if (err instanceof FriendlyError) {
      throw err;
    }

    if (err instanceof Error && err.name === "TimeoutError") {
      throw new FriendlyError(504, CLIENT_MESSAGES.weatherTimeout, {
        cause: err,
      });
    }

    throw new FriendlyError(502, LOG_MESSAGES.weatherFetchFailed, {
      cause: err,
    });
  }
};

export type Weather = Awaited<ReturnType<typeof fetchWeather>>;
