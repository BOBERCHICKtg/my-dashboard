import { useState, useCallback, useEffect } from "react";
import axios from "axios";

interface UseHourlyWeatherOptions {
  lat?: number;
  lon?: number;
  autoFetch?: boolean;
}

interface HourlyData {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m?: number[];
  precipitation_probability?: number[];
  weathercode?: number[];
}

interface UseHourlyWeatherReturn {
  hourlyData: HourlyData | null;
  loading: boolean;
  error: string | null;
  fetchHourlyWeather: (lat?: number, lon?: number) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useHourlyWeather(
  options?: UseHourlyWeatherOptions,
): UseHourlyWeatherReturn {
  const {
    lat: defaultLat = 54.75,
    lon: defaultLon = 83.1,
    autoFetch = true,
  } = options || {};

  const [hourlyData, setHourlyData] = useState<HourlyData | null>(null);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchHourlyWeather = useCallback(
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
              hourly: [
                "temperature_2m",
                "relative_humidity_2m",
                "precipitation_probability",
                "weathercode",
              ],
              forecast_days: 1,
              temperature_unit: "celsius",
              timezone: "auto",
            },
          },
        );

        setHourlyData(response.data.hourly);
        setError(null);
      } catch (error) {
        console.error("Error fetching hourly weather:", error);
        setError("Не удалось загрузить прогноз погоды");
        setHourlyData(null);
      } finally {
        setLoading(false);
      }
    },
    [defaultLat, defaultLon],
  );

  const refresh = useCallback(() => {
    return fetchHourlyWeather();
  }, [fetchHourlyWeather]);

  useEffect(() => {
    if (autoFetch) {
      fetchHourlyWeather();
    }
  }, [autoFetch, fetchHourlyWeather]);

  return {
    hourlyData,
    loading,
    error,
    fetchHourlyWeather,
    refresh,
  };
}
