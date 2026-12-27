import express from "express";
import { config } from "./config.ts";
import { LOG_MESSAGES } from "./messages.ts";
import {
  errorHandler,
  notFoundHandler,
  rateLimiter,
  requestLogger,
} from "./middleware.ts";
import { getCity } from "./handlers.ts";

const app = express();

app.use(requestLogger);
app.use(rateLimiter);

app.get("/weather/:city", getCity);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.port, (error) => {
  if (error) {
    console.error(LOG_MESSAGES.startFailed, error);
    process.exit(1);
  }

  console.log(LOG_MESSAGES.listening(config.port));
});
