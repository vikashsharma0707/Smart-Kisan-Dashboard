import { useState, useEffect } from "react";

const API_KEY = "YOUR_API_KEY";

function Weather() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState("metric"); // metric = °C
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch Weather
  const fetchWeather = async (cityName) => {
    try {
      setLoading(true);
      setError("");

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=${unit}`
      );

      if (!weatherRes.ok) throw new Error("City not found");

      const weatherData = await weatherRes.json();
      setWeather(weatherData);

      // Forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=${unit}`
      );

      const forecastData = await forecastRes.json();

      // Get one forecast per day
      const daily = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      setForecast(daily);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Auto location detect
  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${unit}`
      );

      const data = await res.json();
      setCity(data.name);
    });
  };

  useEffect(() => {
    detectLocation();
  }, []);

  useEffect(() => {
    fetchWeather(city);
  }, [city, unit]);

  return (
    <div style={styles.container}>
      <h1>🌦 Weather Dashboard</h1>

      {/* Search */}
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Enter city..."
          onKeyDown={(e) => {
            if (e.key === "Enter") setCity(e.target.value);
          }}
          style={styles.input}
        />

        <button onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")} style={styles.btn}>
          Toggle °C / °F
        </button>
      </div>

      {loading && <h3>Loading...</h3>}
      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {/* Current Weather */}
      {weather && (
        <div style={styles.card}>
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <h1>{Math.round(weather.main.temp)}°</h1>

          <p>{weather.weather[0].description}</p>

          <div style={styles.row}>
            <span>💧 Humidity: {weather.main.humidity}%</span>
            <span>🌬 Wind: {weather.wind.speed}</span>
          </div>
        </div>
      )}

      {/* Forecast */}
      <h2>5 Day Forecast</h2>

      <div style={styles.forecast}>
        {forecast.map((day, index) => (
          <div key={index} style={styles.forecastCard}>
            <h4>
              {new Date(day.dt_txt).toLocaleDateString()}
            </h4>

            <h2>{Math.round(day.main.temp)}°</h2>

            <p>{day.weather[0].main}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Weather;


// Styles

const styles = {
  container: {
    padding: "30px",
    textAlign: "center",
    fontFamily: "sans-serif",
  },

  searchBox: {
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "8px",
    border: "1px solid gray",
    marginRight: "10px",
  },

  btn: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    background: "black",
    color: "white",
    cursor: "pointer",
  },

  card: {
    background: "#f2f2f2",
    padding: "20px",
    borderRadius: "15px",
    width: "320px",
    margin: "20px auto",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  forecast: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },

  forecastCard: {
    background: "#fafafa",
    padding: "15px",
    borderRadius: "12px",
    width: "120px",
  },
};
