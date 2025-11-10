import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { WeatherSearch } from "@/components/WeatherSearch";
import { WeatherDisplay } from "@/components/WeatherDisplay";
import { useToast } from "@/hooks/use-toast";
import { Cloud } from "lucide-react";

// OpenWeatherMap API configuration
const API_KEY = "bd5e378503939dd2e96e1c569a3b7f7f"; // Demo key - users should get their own from openweathermap.org
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  humidity: number;
  condition: string;
  windSpeed: number;
  description: string;
}

const fetchWeather = async (city: string): Promise<WeatherData> => {
  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("City not found. Please check the spelling and try again.");
    }
    throw new Error("Failed to fetch weather data. Please try again later.");
  }

  const data = await response.json();

  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp,
    humidity: data.main.humidity,
    condition: data.weather[0].main,
    windSpeed: data.wind.speed,
    description: data.weather[0].description,
  };
};

const Index = () => {
  const [searchCity, setSearchCity] = useState("");
  const { toast } = useToast();

  const { data: weather, isLoading, error } = useQuery({
    queryKey: ["weather", searchCity],
    queryFn: () => fetchWeather(searchCity),
    enabled: !!searchCity,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Handle errors with toast
  if (error) {
    toast({
      title: "Error",
      description: error instanceof Error ? error.message : "An error occurred",
      variant: "destructive",
    });
  }

  const handleSearch = (city: string) => {
    setSearchCity(city);
  };

  return (
    <div className="min-h-screen bg-gradient-default transition-smooth">
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in-50 slide-in-from-top-4 duration-700">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cloud className="w-12 h-12 text-primary" />
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Weather Now
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get real-time weather information for any city around the world
          </p>
        </div>

        {/* Search */}
        <div className="mb-12 animate-in fade-in-50 slide-in-from-bottom-4 duration-700 delay-100">
          <WeatherSearch onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Weather Display */}
        {weather && !isLoading && (
          <div className="animate-in fade-in-50 slide-in-from-bottom-4 duration-700 delay-200">
            <WeatherDisplay weather={weather} />
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Cloud className="w-16 h-16 text-primary animate-pulse mb-4" />
            <p className="text-xl text-muted-foreground">Loading weather data...</p>
          </div>
        )}

        {/* Initial State */}
        {!weather && !isLoading && !searchCity && (
          <div className="text-center py-20 animate-in fade-in-50 duration-700 delay-300">
            <Cloud className="w-24 h-24 text-muted-foreground/40 mx-auto mb-6" />
            <p className="text-2xl text-muted-foreground">
              Enter a city name to see the current weather
            </p>
          </div>
        )}

        {/* Footer Note */}
        <div className="text-center mt-16 text-sm text-muted-foreground">
          <p>
            Powered by{" "}
            <a
              href="https://openweathermap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              OpenWeatherMap
            </a>
          </p>
          <p className="mt-2 text-xs">
            Note: Using demo API key. For production use, get your own key from openweathermap.org
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
