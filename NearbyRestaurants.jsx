import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const NearbyRestaurants = ({ restaurants }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="UtensilsCrossed" size={20} color="var(--color-primary)" strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Rekomendasi Kuliner Terdekat</h2>
      </div>
      <div className="space-y-4">
        {restaurants?.map((restaurant) => (
          <div
            key={restaurant?.id}
            className="flex gap-4 p-4 bg-muted hover:bg-muted/80 rounded-lg transition-colors duration-200 cursor-pointer"
          >
            <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
              <Image
                src={restaurant?.image}
                alt={restaurant?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground mb-1 truncate">{restaurant?.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{restaurant?.cuisine}</p>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Icon name="Star" size={14} color="var(--color-warning)" fill="var(--color-warning)" strokeWidth={2} />
                  <span className="text-sm font-medium text-foreground">{restaurant?.rating}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                  <span className="text-sm text-muted-foreground">{restaurant?.distance}</span>
                </div>

                <div className="flex items-center gap-1">
                  <Icon name="DollarSign" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                  <span className="text-sm text-muted-foreground">{restaurant?.priceRange}</span>
                </div>
              </div>
            </div>

            <Icon name="ChevronRight" size={20} color="var(--color-muted-foreground)" strokeWidth={2} className="flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NearbyRestaurants;