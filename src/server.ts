import { app } from "./app.ts";
import { config } from "./config/env.ts";
import { LOG_MESSAGES } from "./utils/messages.ts";

app.listen(config.port, (error) => {
  if (error) {
    console.error(LOG_MESSAGES.startFailed, error);
    process.exit(1);
  }

  console.log(LOG_MESSAGES.listening(config.port));
});
