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
- [Redis](https://redis.io/)
- A free [Visual Crossing](https://www.visualcrossing.com/weather-api) API key

## Setup

```bash
pnpm install
```

## Usage

```bash
pnpm start
```

To check the types:

```bash
pnpm typecheck
```

Implement the logic in `src/server.ts`.
