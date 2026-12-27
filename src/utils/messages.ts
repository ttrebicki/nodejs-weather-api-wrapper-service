// Sent to clients in responses, so keep internal details out of these.
export const CLIENT_MESSAGES = {
  internalError: "Something went wrong",
  invalidUrl: "The URL is not encoded correctly",
  notFound: "Sorry can't find that!",
  rateLimitExceeded: "Too many requests, please try again later.",
  weatherTimeout: "Request to the weather API timed out",
  weatherUnavailable: "Weather service unavailable",
};

// Shown only in the terminal.
export const LOG_MESSAGES = {
  cacheHit: (city: string) => `Cache hit for city: ${city}`,
  cacheMiss: (city: string) => `Cache miss for city: ${city}`,
  cacheReadFailed: "Failed to read weather from Redis:",
  cacheSaveFailed: "Failed to save weather to Redis:",
  invalidApiUrl: "API_URL is not set or is not a valid URL",
  invalidPort: "Invalid PORT. PORT must be an integer between 1 and 65535",
  listening: (port: number) => `Server listening on port ${port}`,
  missingApiKey: "API_KEY is not set",
  missingRedisUrl: "REDIS_URL is not set",
  redisClientConnected: "Redis client connected successfully",
  redisClientError: "Redis client error:",
  startFailed: "Error starting server:",
  weatherFetchFailed: "Failed to fetch weather.",
  weatherHttpError: (status: number) =>
    `Weather API responded with status ${status}`,
  weatherTimeout: "Weather API did not answer in time",
};
