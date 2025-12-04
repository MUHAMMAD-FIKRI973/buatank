import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TripCard = ({ trip, onShare, onReplan, onRate }) => {
  const navigate = useNavigate();

  const getStatusConfig = () => {
    switch (trip?.status) {
      case 'completed':
        return {
          icon: 'CheckCircle',
          color: 'var(--color-success)',
          bgColor: 'bg-success/10',
          text: 'Selesai',
        };
      case 'planned':
        return {
          icon: 'Calendar',
          color: 'var(--color-primary)',
          bgColor: 'bg-primary/10',
          text: 'Direncanakan',
        };
      case 'cancelled':
        return {
          icon: 'XCircle',
          color: 'var(--color-error)',
          bgColor: 'bg-error/10',
          text: 'Dibatalkan',
        };
      default:
        return {
          icon: 'Clock',
          color: 'var(--color-warning)',
          bgColor: 'bg-warning/10',
          text: 'Draft',
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 magnetic-snap">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={trip?.image}
          alt={trip?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className={`absolute top-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded-full ${statusConfig?.bgColor}`}>
          <Icon name={statusConfig?.icon} size={16} color={statusConfig?.color} strokeWidth={2.5} />
          <span className="text-xs font-semibold" style={{ color: statusConfig?.color }}>
            {statusConfig?.text}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-1">{trip?.title}</h3>
        
        <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Icon name="Calendar" size={16} />
            <span>{trip?.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Icon name="MapPin" size={16} />
            <span>{trip?.destinationCount} destinasi</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total Biaya</p>
            <p className="text-lg font-bold text-foreground">{trip?.totalCost}</p>
          </div>
          {trip?.rating && (
            <div className="flex items-center gap-1.5">
              <Icon name="Star" size={18} color="var(--color-warning)" fill="var(--color-warning)" />
              <span className="text-sm font-semibold text-foreground">{trip?.rating}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconPosition="left"
            onClick={() => navigate(`/destination-details?trip=${trip?.id}`)}
            fullWidth
          >
            Lihat Detail
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Share2"
            iconPosition="left"
            onClick={() => onShare(trip)}
            fullWidth
          >
            Bagikan
          </Button>
        </div>

        {trip?.status === 'completed' && !trip?.rating && (
          <Button
            variant="default"
            size="sm"
            iconName="Star"
            iconPosition="left"
            onClick={() => onRate(trip)}
            fullWidth
            className="mt-2"
          >
            Beri Rating
          </Button>
        )}

        {trip?.status === 'planned' && (
          <Button
            variant="secondary"
            size="sm"
            iconName="Edit"
            iconPosition="left"
            onClick={() => navigate(`/itinerary-planner?edit=${trip?.id}`)}
            fullWidth
            className="mt-2"
          >
            Edit Rencana
          </Button>
        )}

        {trip?.status === 'completed' && (
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            onClick={() => onReplan(trip)}
            fullWidth
            className="mt-2"
          >
            Rencanakan Ulang
          </Button>
        )}
      </div>
    </div>
  );
};

export default TripCard;