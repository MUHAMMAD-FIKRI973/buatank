import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryInsights = ({ categories }) => {
  const maxVisits = Math.max(...categories?.map((cat) => cat?.visits));

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="TrendingUp" size={24} color="var(--color-primary)" strokeWidth={2.5} />
        <h3 className="text-lg font-bold text-foreground">Kategori Favorit</h3>
      </div>
      <div className="space-y-4">
        {categories?.map((category) => {
          const percentage = (category?.visits / maxVisits) * 100;
          
          return (
            <div key={category?.id}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon name={category?.icon} size={18} color="var(--color-foreground)" />
                  <span className="text-sm font-medium text-foreground">{category?.name}</span>
                </div>
                <span className="text-sm font-semibold text-foreground">{category?.visits} kunjungan</span>
              </div>
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-primary transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryInsights;