import React, { useState } from 'react';
import Icon from '../AppIcon';

const FilterQuickAccess = ({ onFilterChange }) => {
  const [activeFilters, setActiveFilters] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const filterCategories = [
    { id: 'kuliner', label: 'Kuliner', icon: 'UtensilsCrossed' },
    { id: 'wisata', label: 'Wisata', icon: 'Palmtree' },
    { id: 'belanja', label: 'Belanja', icon: 'ShoppingBag' },
    { id: 'budaya', label: 'Budaya', icon: 'Landmark' },
  ];

  const budgetFilters = [
    { id: 'murah', label: 'Murah', icon: 'DollarSign' },
    { id: 'sedang', label: 'Sedang', icon: 'Coins' },
    { id: 'premium', label: 'Premium', icon: 'Gem' },
  ];

  const toggleFilter = (filterId) => {
    const newFilters = activeFilters?.includes(filterId)
      ? activeFilters?.filter((id) => id !== filterId)
      : [...activeFilters, filterId];
    
    setActiveFilters(newFilters);
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const clearFilters = () => {
    setActiveFilters([]);
    if (onFilterChange) {
      onFilterChange([]);
    }
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon name="SlidersHorizontal" size={20} color="var(--color-foreground)" />
            <span className="font-semibold text-foreground">Filter</span>
            {activeFilters?.length > 0 && (
              <span className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                {activeFilters?.length}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {activeFilters?.length > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Hapus Semua
              </button>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg hover:bg-muted transition-colors duration-200"
            >
              <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={20} />
            </button>
          </div>
        </div>

        <div className={`space-y-3 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
          <div>
            <span className="text-xs font-medium text-muted-foreground mb-2 block">Kategori</span>
            <div className="flex flex-wrap gap-2">
              {filterCategories?.map((filter) => (
                <button
                  key={filter?.id}
                  onClick={() => toggleFilter(filter?.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 magnetic-snap ${
                    activeFilters?.includes(filter?.id)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                >
                  <Icon
                    name={filter?.icon}
                    size={16}
                    strokeWidth={activeFilters?.includes(filter?.id) ? 2.5 : 2}
                  />
                  <span className="text-sm font-medium">{filter?.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-medium text-muted-foreground mb-2 block">Budget</span>
            <div className="flex flex-wrap gap-2">
              {budgetFilters?.map((filter) => (
                <button
                  key={filter?.id}
                  onClick={() => toggleFilter(filter?.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 magnetic-snap ${
                    activeFilters?.includes(filter?.id)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                >
                  <Icon
                    name={filter?.icon}
                    size={16}
                    strokeWidth={activeFilters?.includes(filter?.id) ? 2.5 : 2}
                  />
                  <span className="text-sm font-medium">{filter?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterQuickAccess;