import { Cloud, CloudRain, Sun, Wind, Droplets, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  humidity: number;
  condition: string;
  windSpeed: number;
  description: string;
}

interface WeatherDisplayProps {
  weather: WeatherData;
}

const getWeatherIcon = (condition: string) => {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes("clear")) {
    return <Sun className="w-24 h-24 text-weather-sunny animate-pulse" />;
  } else if (lowerCondition.includes("cloud")) {
    return <Cloud className="w-24 h-24 text-weather-cloudy" />;
  } else if (lowerCondition.includes("rain") || lowerCondition.includes("drizzle")) {
    return <CloudRain className="w-24 h-24 text-weather-rainy" />;
  }
  return <Sun className="w-24 h-24 text-primary" />;
};

const getBackgroundGradient = (condition: string) => {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes("clear")) {
    return "bg-gradient-clear";
  } else if (lowerCondition.includes("cloud")) {
    return "bg-gradient-cloudy";
  } else if (lowerCondition.includes("rain") || lowerCondition.includes("drizzle")) {
    return "bg-gradient-rainy";
  }
  return "bg-gradient-default";
};

export const WeatherDisplay = ({ weather }: WeatherDisplayProps) => {
  const gradientClass = getBackgroundGradient(weather.condition);

  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in-50 slide-in-from-bottom-4 duration-700">
      <Card className={`${gradientClass} border-none shadow-weather overflow-hidden`}>
        <div className="p-8 md:p-12 backdrop-blur-sm bg-card/20">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-card-foreground mb-2">
              {weather.city}, {weather.country}
            </h1>
            <p className="text-xl text-card-foreground/80 capitalize">{weather.description}</p>
          </div>

          {/* Main Weather Display */}
          <div className="flex flex-col items-center mb-10">
            <div className="mb-6">{getWeatherIcon(weather.condition)}</div>
            <div className="text-7xl md:text-8xl font-bold text-card-foreground mb-2">
              {Math.round(weather.temperature)}°C
            </div>
            <div className="text-2xl md:text-3xl font-medium text-card-foreground/90 capitalize">
              {weather.condition}
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card/40 backdrop-blur-md rounded-2xl p-6 border border-border/30 hover:bg-card/50 transition-smooth">
              <div className="flex items-center gap-3 mb-2">
                <Wind className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  Wind Speed
                </span>
              </div>
              <p className="text-3xl font-bold text-card-foreground">{weather.windSpeed} m/s</p>
            </div>

            <div className="bg-card/40 backdrop-blur-md rounded-2xl p-6 border border-border/30 hover:bg-card/50 transition-smooth">
              <div className="flex items-center gap-3 mb-2">
                <Droplets className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  Humidity
                </span>
              </div>
              <p className="text-3xl font-bold text-card-foreground">{weather.humidity}%</p>
            </div>

            <div className="bg-card/40 backdrop-blur-md rounded-2xl p-6 border border-border/30 hover:bg-card/50 transition-smooth">
              <div className="flex items-center gap-3 mb-2">
                <Eye className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  Feels Like
                </span>
              </div>
              <p className="text-3xl font-bold text-card-foreground">
                {Math.round(weather.temperature)}°C
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
