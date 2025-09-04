import React from "react";

export default function WeatherCard({ weather }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 mt-6 text-center w-80">
      <h2 className="text-xl font-bold mb-2">
        {weather.city}, {weather.country}
      </h2>
      <p className="text-gray-600">Temperature: {weather.temperature}°C</p>
      <p className="text-gray-600">Windspeed: {weather.windspeed} km/h</p>
      <p className="text-gray-600">Direction: {weather.winddirection}°</p>
      <p className="text-gray-600">
        Condition: {weather.weathercode === 0 ? "Clear" : "Cloudy/Other"}
      </p>
    </div>
  );
}
