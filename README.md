# Weather API (Node.js + TypeScript)

**Project URL:** https://roadmap.sh/projects/weather-api-wrapper-service

Solution for the [Weather API project](https://roadmap.sh/projects/weather-api-wrapper-service) on [roadmap.sh](https://roadmap.sh/).

An HTTP API that returns the weather for a city. It gets the data from a third-party weather service and keeps it in a Redis cache, so repeated requests for the same city don't call that service again.

## What it should do

1. Return the weather for a given city as JSON.
2. Get the data from a third-party API, [Visual Crossing](https://www.visualcrossing.com/weather-api).
3. Cache each result in Redis under the city, with an expiration time (for example 12 hours).
4. Read the API key and the Redis connection string from environment variables.
5. Return a clear error when the city is invalid or the third-party API is down.
6. Limit the number of requests a client can make.

### Constraints

- Any language is allowed. This repo uses **Node.js** with **TypeScript**.
- Packages are allowed, for example for the server, Redis and rate limiting.
- The API key is never committed to the repository.

## Requirements

- [Node.js](https://nodejs.org/) **22.18 or newer**. It runs the TypeScript files directly, without a build step. TypeScript itself is a dev dependency, used only for `pnpm typecheck`.
- [pnpm](https://pnpm.io/installation), the package manager used in this project.
- [Redis](https://redis.io/), for example in [Docker](https://docs.docker.com/get-started/get-docker/)
- A free [Visual Crossing](https://www.visualcrossing.com/weather-api) API key

## Setup

1. Install the packages:

   ```bash
   pnpm install
   ```

2. Create your settings file, then put your Visual Crossing key in `API_KEY`:

   ```bash
   cp .env.example .env
   ```

   | Variable | Meaning |
   |---|---|
   | `PORT` | Port the server listens on. Optional, 3000 by default. |
   | `API_KEY` | Your Visual Crossing API key |
   | `API_URL` | Address of the Visual Crossing timeline API, without a slash at the end |
   | `REDIS_URL` | Redis connection string |

3. Start Redis. With Docker:

   ```bash
   docker run -d --name weather-redis -p 6379:6379 redis:8
   ```

## Usage

Start the server:

```bash
pnpm start
```

Then ask for a city:

```bash
curl http://localhost:3000/weather/London
```

```json
{"city":"london","temperature":6.2,"description":"Partially cloudy"}
```

The temperature is in degrees Celsius. Write a space in a city name as `%20`: `/weather/New%20York`.

### Errors

Every error is JSON with one field, for example `{"error":"Weather service unavailable"}`.

| Status | When |
|---|---|
| 400 | The URL is not encoded correctly |
| 404 | The city or the path does not exist |
| 429 | More than 100 requests from one client in 15 minutes. `Retry-After` says how many seconds to wait. |
| 500 | Unexpected error in this server |
| 502 | Visual Crossing can't be reached, or it returned an error or unexpected data |
| 504 | Visual Crossing did not answer within 5 seconds |

### Cache

Results stay in Redis for 30 minutes, and `London` and `london` share one entry. If Redis is down, the API still works, but every request calls Visual Crossing.

### Type check

```bash
pnpm typecheck
```
