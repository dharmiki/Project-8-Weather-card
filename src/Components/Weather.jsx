import React, { useState } from "react";
import axios from "axios";

const WeatherCard = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "dd161766e1393e357ca885a14f4c2f37";
  // API FETCHING
  const getWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(response.data);
      setError("");
    } catch (err) {
      setError("City not found");
      setWeather(null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-500 to-sky-200">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-80 text-center transition-transform transform hover:scale-105 duration-300">
        <h1 className="text-3xl font-bold mb-4 text-blue-600">Weather App</h1>

        <div className="flex mb-4">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-grow border-2 border-blue-300 rounded-l-lg p-2 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={getWeather}
            className="bg-blue-500 text-white px-4 rounded-r-lg hover:bg-blue-600 transition-colors"
          >
            Search
          </button>
        </div>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        {weather && (
          <div className="space-y-2 animate-fadeIn">
            <h2 className="text-xl font-medium text-gray-800">{weather.name}</h2>
            <p className="text-5xl font-bold text-blue-700">
              {Math.round(weather.main.temp)}°C
            </p>
            <p className="capitalize text-gray-600">
              {weather.weather[0].description}
            </p>
            <p className="text-sm text-gray-500">
              Humidity: {weather.main.humidity}% | Wind: {weather.wind.speed} m/s
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
