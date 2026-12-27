// Their messages are for the log. errorHandler decides what clients see.
export class WeatherError extends Error {}

export class CityNotFoundError extends WeatherError {}
export class WeatherTimeoutError extends WeatherError {}
export class WeatherUnavailableError extends WeatherError {}
