import { LOG_MESSAGES } from "../utils/messages.ts";

const PORT = Number(process.env.PORT || 3000);
const API_KEY = process.env.API_KEY;
const API_URL = process.env.API_URL;

if (!Number.isInteger(PORT) || PORT <= 0 || PORT > 65535) {
  console.error(LOG_MESSAGES.invalidPort);
  process.exit(1);
}

if (!API_KEY) {
  console.error(LOG_MESSAGES.missingApiKey);
  process.exit(1);
}

if (!API_URL || URL.canParse(API_URL) === false) {
  console.error(LOG_MESSAGES.invalidApiUrl);
  process.exit(1);
}

if (!process.env.REDIS_URL) {
  console.error(LOG_MESSAGES.missingRedisUrl);
  process.exit(1);
}

// Built after the checks, so TypeScript knows every value is set.
export const config = {
  port: PORT,
  apiKey: API_KEY,
  apiUrl: API_URL,
  redisUrl: process.env.REDIS_URL,
};
