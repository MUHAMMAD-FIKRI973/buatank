import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TrendingDestinations = ({ destinations, onDestinationClick }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="TrendingUp" size={20} color="var(--color-primary)" strokeWidth={2.5} />
        <h3 className="font-semibold text-foreground">Trending Minggu Ini</h3>
      </div>
      <div className="space-y-3">
        {destinations?.map((destination, index) => (
          <button
            key={destination?.id}
            onClick={() => onDestinationClick(destination)}
            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors duration-200 text-left"
          >
            <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full flex-shrink-0">
              <span className="text-sm font-bold text-primary">{index + 1}</span>
            </div>
            <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={destination?.image}
                alt={destination?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-foreground line-clamp-1">
                {destination?.name}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <Icon name="Star" size={12} fill="var(--color-warning)" color="var(--color-warning)" />
                <span className="text-xs text-muted-foreground">{destination?.rating}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">{destination?.visitors} pengunjung</span>
              </div>
            </div>
            <Icon name="ChevronRight" size={16} color="var(--color-muted-foreground)" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default TrendingDestinations;