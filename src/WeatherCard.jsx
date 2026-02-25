
function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <div className="weather-city">{weather.city}</div>

      <div className="weather-condition">
        Weather Code: {weather.weathercode}
      </div>

      <div className="weather-grid">
        <div className="weather-item">
          <div className="weather-label">Temperature</div>
          <div className="weather-value">
            {weather.temperature}°C
          </div>
        </div>

        <div className="weather-item">
          <div className="weather-label">Wind Speed</div>
          <div className="weather-value">
            {weather.windspeed} km/h
          </div>
        </div>

        <div className="weather-item">
          <div className="weather-label">Wind Direction</div>
          <div className="weather-value">
            {weather.winddirection}°
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;