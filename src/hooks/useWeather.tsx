// hooks/useWeather.ts
import { useState, useCallback, useEffect } from "react";
import axios from "axios";

interface UseWeatherOptions {
  lat?: number;
  lon?: number;
  autoFetch?: boolean;
}

interface UseWeatherReturn {
  temperature: number | null;
  loading: boolean;
  error: string | null;
  fetchWeather: (lat?: number, lon?: number) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useWeather(options?: UseWeatherOptions): UseWeatherReturn {
  const {
    lat: defaultLat = 54.75,
    lon: defaultLon = 83.1,
    autoFetch = true,
  } = options || {};

  const [temperature, setTemperature] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(
    async (lat?: number, lon?: number) => {
      const targetLat = lat ?? defaultLat;
      const targetLon = lon ?? defaultLon;

      try {
        setLoading(true);
        const response = await axios.get(
          "https://api.open-meteo.com/v1/forecast",
          {
            params: {
              latitude: targetLat,
              longitude: targetLon,
              current_weather: true,
              temperature_unit: "celsius",
            },
          },
        );

        setTemperature(response.data.current_weather.temperature);
        setError(null);
      } catch (error) {
        console.error("Error fetching temperature:", error);
        setError("Не удалось загрузить температуру");
      } finally {
        setLoading(false);
      }
    },
    [defaultLat, defaultLon],
  );

  const refresh = useCallback(() => {
    return fetchWeather();
  }, [fetchWeather]);

  useEffect(() => {
    if (autoFetch) {
      fetchWeather();
    }
  }, [autoFetch, fetchWeather]);

  return {
    temperature,
    loading,
    error,
    fetchWeather,
    refresh,
  };
}

