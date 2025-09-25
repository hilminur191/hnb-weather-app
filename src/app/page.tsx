"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";

interface WeatherData {
  name: string;
  main: {
    temp: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
}

export default function Home() {
  const [, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
      );
      if (!res.ok) {
        throw new Error("City not found");
      }
      const data: WeatherData = await res.json();
      setWeather(data);
      setCity(cityName);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occured");
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const getBackgroundClass = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "clear":
        return "from-sky-400 to-blue-600";
      case "clouds":
        return "from-gray-400 to-gray-600";
      case "rain":
      case "drizzle":
      case "thunderstorm":
        return "from-gray-700 to-gray-900";
      case "snow":
        return "from-blue-100 to-blue-300";
      default:
        return "from-blue-400 to-indigo-500";
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br transition-colors duration-500 ${
        weather
          ? getBackgroundClass(weather.weather[0].main)
          : "from-blue-400 to-indigo-500"
      }`}
    >
      <h1 className="text-3xl font-bold text-white mb-6">Weather App</h1>
      <SearchBar onSearch={fetchWeather} />

      <div className="mt-8">
        {loading && <p className="text-white">Loading...</p>}
        {error && <p className="text-red-200">{error}</p>}
        {weather && (
          <WeatherCard
            city={weather.name}
            temp={Math.round(weather?.main.temp)}
            condition={weather.weather[0].description}
            icon={weather.weather[0].icon}
          />
        )}
      </div>
    </div>
  );
}
