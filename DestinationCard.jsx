import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DestinationCard = ({ destination, onAddToItinerary, onViewDetails, onShare }) => {
  const getCategoryColor = (category) => {
    const colors = {
      kuliner: 'bg-warning/10 text-warning',
      wisata: 'bg-primary/10 text-primary',
      belanja: 'bg-success/10 text-success',
      budaya: 'bg-error/10 text-error',
    };
    return colors?.[category] || 'bg-muted text-muted-foreground';
  };

  const getCrowdLevel = (level) => {
    const levels = {
      rendah: { icon: 'Users', color: 'var(--color-success)', text: 'Sepi' },
      sedang: { icon: 'Users', color: 'var(--color-warning)', text: 'Sedang' },
      tinggi: { icon: 'Users', color: 'var(--color-error)', text: 'Ramai' },
    };
    return levels?.[level] || levels?.sedang;
  };

  const crowd = getCrowdLevel(destination?.crowdLevel);

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-200 magnetic-snap">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={destination?.image}
          alt={destination?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(destination?.category)}`}>
            {destination?.category}
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-card/95 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
          <Icon name="Star" size={14} fill="var(--color-warning)" color="var(--color-warning)" />
          <span className="text-sm font-bold text-foreground">{destination?.rating}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-1">
          {destination?.name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {destination?.description}
        </p>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Icon name="MapPin" size={16} color="var(--color-muted-foreground)" />
            <span className="text-sm text-foreground font-medium">{destination?.distance}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
            <span className="text-sm text-foreground font-medium">{destination?.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Wallet" size={16} color="var(--color-muted-foreground)" />
            <span className="text-sm text-foreground font-medium">{destination?.cost}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name={crowd?.icon} size={16} color={crowd?.color} />
            <span className="text-sm text-foreground font-medium">{crowd?.text}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
          <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
          <span className="text-xs text-muted-foreground">{destination?.operatingHours}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="default"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={() => onAddToItinerary(destination)}
            fullWidth
          >
            Tambah ke Rencana
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            onClick={() => onViewDetails(destination)}
          />
          <Button
            variant="outline"
            size="sm"
            iconName="Share2"
            onClick={() => onShare(destination)}
          />
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;