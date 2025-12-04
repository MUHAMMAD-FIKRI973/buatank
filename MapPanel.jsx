import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MapPanel = ({ destinations, selectedDestination, onDestinationSelect, userLocation }) => {
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMapLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const categoryColors = {
    kuliner: '#F59E0B',
    wisata: '#0EA5E9',
    belanja: '#10B981',
    budaya: '#EF4444',
  };

  return (
    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
      {!mapLoaded ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon name="Loader2" size={32} className="animate-spin" color="var(--color-primary)" />
        </div>
      ) : (
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Travel Recommendations Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${userLocation?.lat},${userLocation?.lng}&z=13&output=embed`}
          className="w-full h-full"
        />
      )}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <div className="bg-card/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
          <div className="flex items-center gap-2">
            <Icon name="MapPin" size={16} color="var(--color-primary)" strokeWidth={2.5} />
            <span className="text-sm font-medium text-foreground">
              {destinations?.length} destinasi ditemukan
            </span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
        <div className="text-xs font-medium text-muted-foreground mb-2">Kategori</div>
        <div className="space-y-1.5">
          {Object.entries(categoryColors)?.map(([category, color]) => (
            <div key={category} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-xs text-foreground capitalize">{category}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapPanel;