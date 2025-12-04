import React from 'react';
import Icon from '../../../components/AppIcon';

const WeatherWidget = ({ weather }) => {
  const getWeatherIcon = (condition) => {
    const icons = {
      cerah: 'Sun',
      berawan: 'Cloud',
      hujan: 'CloudRain',
      mendung: 'CloudDrizzle',
    };
    return icons?.[condition] || 'Cloud';
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground mb-1">Cuaca Hari Ini</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{weather?.temperature}°C</span>
            <span className="text-sm text-muted-foreground capitalize">{weather?.condition}</span>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <Icon name="Droplets" size={14} color="var(--color-primary)" />
              <span className="text-xs text-muted-foreground">{weather?.humidity}%</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon name="Wind" size={14} color="var(--color-primary)" />
              <span className="text-xs text-muted-foreground">{weather?.windSpeed} km/h</span>
            </div>
          </div>
        </div>
        <Icon
          name={getWeatherIcon(weather?.condition)}
          size={48}
          color="var(--color-primary)"
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
};

export default WeatherWidget;