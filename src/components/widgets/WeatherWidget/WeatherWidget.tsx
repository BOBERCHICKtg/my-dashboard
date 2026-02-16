import { useWeather } from "../../../hooks/useWeather";
import { useWeatherConditions } from "../../../hooks/useWeatherConditions";
import { getTimeOfDayGradient } from "../../../utils/timeOfDay";
import "./weather.styles.css";
import { useState, useEffect } from "react";

function WeatherWidget() {
  const { temperature, loading, error, refresh } = useWeather({
    lat: 54.75,
    lon: 83.1,
    autoFetch: true,
  });

  const { conditions } = useWeatherConditions({
    lat: 54.75,
    lon: 83.1,
    autoFetch: true,
  });

  // Состояние для текущего времени и даты
  const [currentDateTime, setCurrentDateTime] = useState({
    time: "",
    date: "",
    dayOfWeek: "",
  });

  const gradient = getTimeOfDayGradient();

  // Обновление времени и даты
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      // Время
      const timeString = now.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      // Дата
      const dateString = now.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
      });

      // День недели
      const dayOfWeek = now.toLocaleDateString("ru-RU", {
        weekday: "long",
      });

      setCurrentDateTime({
        time: timeString,
        date: dateString,
        dayOfWeek: dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1),
      });
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <p>Загрузка погоды...</p>;
  }

  if (error) {
    return (
      <div>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={refresh}>Попробовать снова</button>
      </div>
    );
  }

  return (
    <div className="weather">
      <div
        className="weatherBox"
        style={{
          background: gradient,
        }}
      >
        {/* Дата и время */}
        <div className="datetimeDisplay">
          <div className="dateInfo">
            <span className="dayOfWeek">{currentDateTime.dayOfWeek}</span>
            <span className="currentDate">{currentDateTime.date}</span>
          </div>
          <div className="timeInfo">
            <span className="currentTime">{currentDateTime.time}</span>
          </div>
        </div>

        <p className="weatherTemp">
          <strong>{temperature}°C</strong>
        </p>
        <p className="weatherConditions">
          {conditions?.description || "Погодные условия"}
        </p>
      </div>
    </div>
  );
}

export default WeatherWidget;
