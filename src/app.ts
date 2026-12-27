import express from "express";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.ts";
import { rateLimiter } from "./middleware/rate-limiter.ts";
import { requestLogger } from "./middleware/request-logger.ts";
import { weatherRouter } from "./routes/weather.routes.ts";

export const app = express();

app.use(requestLogger);
app.use(rateLimiter);

app.use("/weather", weatherRouter);

app.use(notFoundHandler);
app.use(errorHandler);
