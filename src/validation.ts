import { z } from "zod";

export const WeatherSchema = z.object({
  resolvedAddress: z.string(),
  currentConditions: z.object({
    temp: z.number(),
    conditions: z.string(),
  }),
});
