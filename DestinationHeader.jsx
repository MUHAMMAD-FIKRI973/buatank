import React from 'react';
import Icon from '../../../components/AppIcon';

const DestinationHeader = ({ name, category, rating, reviewCount, isOpen, accessibility }) => {
  const getCategoryConfig = (cat) => {
    const configs = {
      kuliner: { icon: 'UtensilsCrossed', color: 'var(--color-warning)', bg: 'bg-warning/10' },
      wisata: { icon: 'Palmtree', color: 'var(--color-success)', bg: 'bg-success/10' },
      belanja: { icon: 'ShoppingBag', color: 'var(--color-primary)', bg: 'bg-primary/10' },
      budaya: { icon: 'Landmark', color: 'var(--color-accent)', bg: 'bg-accent/10' },
    };
    return configs?.[cat] || configs?.wisata;
  };

  const categoryConfig = getCategoryConfig(category);

  return (
    <div className="bg-card border-b border-border px-4 py-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3">
              {name}
            </h1>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${categoryConfig?.bg}`}>
                <Icon name={categoryConfig?.icon} size={18} color={categoryConfig?.color} strokeWidth={2} />
                <span className="text-sm font-medium" style={{ color: categoryConfig?.color }}>
                  {category?.charAt(0)?.toUpperCase() + category?.slice(1)}
                </span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-warning/10 rounded-lg">
                <Icon name="Star" size={18} color="var(--color-warning)" fill="var(--color-warning)" strokeWidth={2} />
                <span className="text-sm font-bold text-warning">{rating}</span>
                <span className="text-sm text-muted-foreground">({reviewCount} ulasan)</span>
              </div>

              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                isOpen ? 'bg-success/10' : 'bg-error/10'
              }`}>
                <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-success' : 'bg-error'}`} />
                <span className={`text-sm font-medium ${isOpen ? 'text-success' : 'text-error'}`}>
                  {isOpen ? 'Buka Sekarang' : 'Tutup'}
                </span>
              </div>
            </div>
          </div>

          <button className="flex items-center justify-center w-10 h-10 bg-muted hover:bg-muted/80 rounded-full transition-colors duration-200 magnetic-snap">
            <Icon name="Heart" size={20} color="var(--color-foreground)" strokeWidth={2} />
          </button>
        </div>

        {accessibility && (
          <div className="flex items-center gap-2 px-3 py-2 bg-primary/10 rounded-lg">
            <Icon name="Accessibility" size={18} color="var(--color-primary)" strokeWidth={2} />
            <span className="text-sm text-primary font-medium">{accessibility}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DestinationHeader;