import type { Request, Response } from "express";
import { getWeather } from "../services/weather.service.ts";

export const getWeatherByCity = async (
  req: Request<{ city: string }>,
  res: Response,
) => {
  const weather = await getWeather(req.params.city);

  res.json(weather);
};
