import "./App.css";
import CryptoWidget from "./components/widgets/CryptoWidget/CryptoWidget";
import NewsWidget from "./components/widgets/NewsWidget/NewsWidget";
import WeatherChartWidget from "./components/widgets/WeatherChartWidget/WeatherChartWidget";
import WeatherWidget from "./components/widgets/WeatherWidget/WeatherWidget";

function App() {
  return (
    <div className="Widget">
      <div className="WidgetBox">
        <WeatherWidget />
        <CryptoWidget />
        <NewsWidget />
      </div>
      <div className="WidgetChart">
        <WeatherChartWidget />
      </div>
    </div>
  );
}

export default App;
