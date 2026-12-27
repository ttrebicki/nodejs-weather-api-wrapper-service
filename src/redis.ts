import { createClient } from "redis";
import { config } from "./config.ts";
import { LOG_MESSAGES } from "./messages.ts";

const client = createClient({
  url: config.redisUrl,
  disableOfflineQueue: true,
});

client.on("error", (err) => console.error(LOG_MESSAGES.redisClientError, err));
client.on("ready", () => console.log(LOG_MESSAGES.redisClientConnected));

client.connect();

export default client;
