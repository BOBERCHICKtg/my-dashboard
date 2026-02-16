// hooks/useWeatherConditions.ts
import { useState, useCallback, useEffect } from "react";
import axios from "axios";

interface UseWeatherConditionsOptions {
  lat?: number;
  lon?: number;
  autoFetch?: boolean;
}

interface WeatherConditions {
  description: string;
  weatherCode: number;
}

interface UseWeatherConditionsReturn {
  conditions: WeatherConditions | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

/**
 * Получение описания погоды по коду ВМО
 */
function getWeatherDescription(code: number): string {
  const weatherDescriptions: Record<number, string> = {
    0: "Чистое небо",
    1: "Преимущественно ясно",
    2: "Переменная облачность",
    3: "Пасмурно",
    45: "Туман",
    48: "Туман с инеем",
    51: "Слабая морось",
    53: "Умеренная морось",
    55: "Сильная морось",
    56: "Слабый ледяной дождь",
    57: "Сильный ледяной дождь",
    61: "Небольшой дождь",
    63: "Умеренный дождь",
    65: "Сильный дождь",
    66: "Слабый ледяной дождь",
    67: "Сильный ледяной дождь",
    71: "Небольшой снегопад",
    73: "Умеренный снегопад",
    75: "Сильный снегопад",
    77: "Снежные зерна",
    80: "Небольшие ливни",
    81: "Умеренные ливни",
    82: "Сильные ливни",
    85: "Небольшой снегопад",
    86: "Сильный снегопад",
    95: "Гроза",
    96: "Гроза с мелким градом",
    99: "Гроза с крупным градом",
  };

  if (code >= 1 && code <= 3) {
    const descriptions = [
      "Преимущественно ясно",
      "Переменная облачность",
      "Пасмурно",
    ];
    return descriptions[code - 1] || "Облачно";
  }

  return weatherDescriptions[code] || "Неизвестные условия";
}

/**
 * Кастомный хук для получения погодных условий
 */
export function useWeatherConditions(
  options?: UseWeatherConditionsOptions,
): UseWeatherConditionsReturn {
  const {
    lat: defaultLat = 54.75,
    lon: defaultLon = 83.1,
    autoFetch = true,
  } = options || {};

  const [conditions, setConditions] = useState<WeatherConditions | null>(null);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchConditions = useCallback(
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
            },
          },
        );

        const weatherCode = response.data.current_weather.weathercode;

        const weatherConditions: WeatherConditions = {
          description: getWeatherDescription(weatherCode),
          weatherCode: weatherCode,
        };

        setConditions(weatherConditions);
        setError(null);
      } catch (error) {
        console.error("Error fetching weather conditions:", error);
        setError("Не удалось загрузить погодные условия");
        setConditions(null);
      } finally {
        setLoading(false);
      }
    },
    [defaultLat, defaultLon],
  );

  const refresh = useCallback(() => {
    return fetchConditions();
  }, [fetchConditions]);

  useEffect(() => {
    if (autoFetch) {
      fetchConditions();
    }
  }, [autoFetch, fetchConditions]);

  return {
    conditions,
    loading,
    error,
    refresh,
  };
}
