import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFilterChange, onResetFilters }) => {
  const budgetOptions = [
    { value: 'all', label: 'Semua Budget' },
    { value: 'murah', label: 'Murah (< Rp 50.000)' },
    { value: 'sedang', label: 'Sedang (Rp 50.000 - Rp 200.000)' },
    { value: 'premium', label: 'Premium (> Rp 200.000)' },
  ];

  const durationOptions = [
    { value: 'all', label: 'Semua Durasi' },
    { value: 'half-day', label: 'Setengah Hari (2-4 jam)' },
    { value: 'full-day', label: 'Seharian (5-8 jam)' },
    { value: 'multi-day', label: 'Multi Hari' },
  ];

  const sortOptions = [
    { value: 'recommended', label: 'Rekomendasi AI' },
    { value: 'distance', label: 'Jarak Terdekat' },
    { value: 'rating', label: 'Rating Tertinggi' },
    { value: 'popular', label: 'Paling Populer' },
    { value: 'cost-low', label: 'Harga Terendah' },
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="SlidersHorizontal" size={20} color="var(--color-foreground)" />
          <h3 className="font-semibold text-foreground">Filter & Urutkan</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          onClick={onResetFilters}
        >
          Reset
        </Button>
      </div>
      <div className="space-y-3">
        <Select
          label="Urutkan Berdasarkan"
          options={sortOptions}
          value={filters?.sortBy}
          onChange={(value) => onFilterChange({ sortBy: value })}
        />

        <Select
          label="Budget"
          options={budgetOptions}
          value={filters?.budget}
          onChange={(value) => onFilterChange({ budget: value })}
        />

        <Select
          label="Durasi Kunjungan"
          options={durationOptions}
          value={filters?.duration}
          onChange={(value) => onFilterChange({ duration: value })}
        />

        <div className="pt-2 border-t border-border">
          <div className="text-sm font-medium text-foreground mb-3">Preferensi</div>
          <div className="space-y-2">
            <Checkbox
              label="Ramah Keluarga"
              checked={filters?.familyFriendly}
              onChange={(e) => onFilterChange({ familyFriendly: e?.target?.checked })}
            />
            <Checkbox
              label="Romantis"
              checked={filters?.romantic}
              onChange={(e) => onFilterChange({ romantic: e?.target?.checked })}
            />
            <Checkbox
              label="Solo Traveler"
              checked={filters?.soloTraveler}
              onChange={(e) => onFilterChange({ soloTraveler: e?.target?.checked })}
            />
            <Checkbox
              label="Aksesibilitas"
              checked={filters?.accessible}
              onChange={(e) => onFilterChange({ accessible: e?.target?.checked })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;