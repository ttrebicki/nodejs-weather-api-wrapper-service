import { Router } from "express";
import { getWeatherByCity } from "../controllers/weather.controller.ts";

export const weatherRouter = Router();

weatherRouter.get("/:city", getWeatherByCity);
