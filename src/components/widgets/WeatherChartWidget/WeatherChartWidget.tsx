import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
  Bar,
} from "recharts";
import { useHourlyWeather } from "../../../hooks/useHourlyWeather";
import "./weather-chart.styles.css";

type ChartType = "temperature" | "humidity" | "precipitation";

function WeatherChartWidget() {
  const [chartType, setChartType] = useState<ChartType>("temperature");
  const { hourlyData, loading, error, refresh } = useHourlyWeather({
    lat: 54.75,
    lon: 83.1,
    autoFetch: true,
  });

  // Форматирование времени
  const formatTime = (timeString: string): string => {
    const date = new Date(timeString);
    return date
      .toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .slice(0, 5); // Только часы и минуты
  };

  // Подготовка данных для графика
  const chartData =
    hourlyData?.time.map((time, index) => ({
      time: formatTime(time),
      temperature: Math.round(hourlyData.temperature_2m[index] * 10) / 10,
      humidity: hourlyData.relative_humidity_2m?.[index] || 0,
      precipitation: hourlyData.precipitation_probability?.[index] || 0,
      hour: index,
    })) || [];

  // Фильтруем данные для отображения (каждые 2 часа)
  const filteredData = chartData.filter((_, index) => index % 2 === 0);

  // Получаем мин и макс температуру
  const temperatures = chartData.map((d) => d.temperature);
  const minTemp = Math.min(...temperatures);
  const maxTemp = Math.max(...temperatures);

  if (loading) {
    return (
      <div className="weatherChart">
        <div className="weatherChartBox loading">
          <div className="loadingSpinner"></div>
          <p>Загрузка графика...</p>
        </div>
      </div>
    );
  }

  if (error || !hourlyData) {
    return (
      <div className="weatherChart">
        <div className="weatherChartBox error">
          <p className="errorText">{error || "Нет данных"}</p>
          <button className="retryButton" onClick={refresh}>
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  const gradientColors = {
    temperature: "linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)",
    humidity: "linear-gradient(135deg, #4A90E2 0%, #50E3C2 100%)",
    precipitation: "linear-gradient(135deg, #F5A623 0%, #F8E71C 100%)",
  };

  return (
    <div className="weatherChart">
      <div
        className="weatherChartBox"
        style={{
          background: gradientColors[chartType],
        }}
      >
        {/* Заголовок */}
        <div className="chartHeader">
          <h2 className="chartTitle">Прогноз на 24 часа</h2>
          <div className="chartControls">
            <button
              className={`chartTypeButton ${chartType === "temperature" ? "active" : ""}`}
              onClick={() => setChartType("temperature")}
            >
              🌡️ Температура
            </button>
            <button
              className={`chartTypeButton ${chartType === "humidity" ? "active" : ""}`}
              onClick={() => setChartType("humidity")}
            >
              💧 Влажность
            </button>
            <button
              className={`chartTypeButton ${chartType === "precipitation" ? "active" : ""}`}
              onClick={() => setChartType("precipitation")}
            >
              ☔ Осадки
            </button>
            <button
              className="refreshChartButton"
              onClick={refresh}
              title="Обновить"
            >
              ↻
            </button>
          </div>
        </div>

        {/* Статистика */}
        <div className="chartStats">
          <div className="statItem">
            <span className="statLabel">Мин:</span>
            <span className="statValue">{minTemp}°C</span>
          </div>
          <div className="statItem">
            <span className="statLabel">Текущая:</span>
            <span className="statValue">{chartData[0]?.temperature}°C</span>
          </div>
          <div className="statItem">
            <span className="statLabel">Макс:</span>
            <span className="statValue">{maxTemp}°C</span>
          </div>
        </div>

        {/* График */}
        <div className="chartContainer">
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={filteredData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.2)"
              />
              <XAxis
                dataKey="time"
                stroke="rgba(255,255,255,0.7)"
                tick={{ fill: "white", fontSize: 12 }}
              />
              <YAxis
                stroke="rgba(255,255,255,0.7)"
                tick={{ fill: "white", fontSize: 12 }}
                domain={
                  chartType === "temperature"
                    ? [minTemp - 2, maxTemp + 2]
                    : [0, 100]
                }
              />
              <Tooltip
                contentStyle={{
                  background: "rgba(0,0,0,0.8)",
                  border: "none",
                  borderRadius: "10px",
                  color: "white",
                }}
              />

              {chartType === "temperature" && (
                <>
                  <Area
                    type="monotone"
                    dataKey="temperature"
                    stroke="#ffffff"
                    fill="rgba(255,255,255,0.3)"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="temperature"
                    stroke="#ffffff"
                    strokeWidth={2}
                    dot={{ fill: "white", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </>
              )}

              {chartType === "humidity" && (
                <Bar
                  dataKey="humidity"
                  fill="rgba(255,255,255,0.6)"
                  radius={[4, 4, 0, 0]}
                />
              )}

              {chartType === "precipitation" && (
                <Line
                  type="monotone"
                  dataKey="precipitation"
                  stroke="#ffffff"
                  strokeWidth={3}
                  dot={{ fill: "white", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Подпись */}
        <div className="chartFooter">
          <span className="chartLocation">Новосибирск</span>
          <span className="chartUpdate">
            Обновлено:{" "}
            {new Date().toLocaleTimeString("ru-RU", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>
    </div>
  );
}

export default WeatherChartWidget;
