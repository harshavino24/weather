import React, { useState } from "react";

function App() {

  const [date, setDate] = useState("");
  const [weatherData, setWeatherData] = useState([]);

  const getWeather = () => {

    fetch("http://localhost:8080/weather/date?date=" + date)
      .then(response => response.json())
      .then(data => {
        setWeatherData(data);
      });

  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Delhi Weather App</h1>

      <input
        type="text"
        placeholder="Enter Date (YYYY-MM-DD)"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={getWeather}>
        Search
      </button>

      <h2>Result:</h2>

      <ul>
        {weatherData.map((item, index) => (
          <li key={index}>
            Date: {item.date} |
            Temp: {item.temperature}°C |
            Humidity: {item.humidity}% |
            Pressure: {item.pressure} |
            Condition: {item.condition}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
