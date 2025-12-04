import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const TravelPreferences = ({ preferences, onPreferencesChange }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences);

  const radiusOptions = [
    { value: '5', label: '5 km' },
    { value: '10', label: '10 km' },
    { value: '25', label: '25 km' },
    { value: '50', label: '50 km' },
    { value: '100', label: '100 km' }
  ];

  const budgetOptions = [
    { value: 'low', label: 'Hemat (< Rp 100.000)' },
    { value: 'medium', label: 'Sedang (Rp 100.000 - Rp 500.000)' },
    { value: 'high', label: 'Premium (> Rp 500.000)' }
  ];

  const transportOptions = [
    { value: 'walking', label: 'Jalan Kaki' },
    { value: 'motorcycle', label: 'Motor' },
    { value: 'car', label: 'Mobil' },
    { value: 'public', label: 'Transportasi Umum' }
  ];

  const categoryPreferences = [
    { id: 'nature', label: 'Alam & Pantai', icon: 'Palmtree' },
    { id: 'culinary', label: 'Kuliner', icon: 'UtensilsCrossed' },
    { id: 'history', label: 'Sejarah & Budaya', icon: 'Landmark' },
    { id: 'entertainment', label: 'Hiburan', icon: 'PartyPopper' },
    { id: 'education', label: 'Edukasi', icon: 'GraduationCap' },
    { id: 'shopping', label: 'Belanja', icon: 'ShoppingBag' }
  ];

  const travelStyles = [
    { id: 'family', label: 'Keluarga', icon: 'Users' },
    { id: 'romantic', label: 'Romantis', icon: 'Heart' },
    { id: 'solo', label: 'Solo', icon: 'User' },
    { id: 'group', label: 'Grup', icon: 'UsersRound' }
  ];

  const handleCategoryToggle = (categoryId) => {
    const updated = localPreferences?.categories?.includes(categoryId)
      ? localPreferences?.categories?.filter(id => id !== categoryId)
      : [...localPreferences?.categories, categoryId];
    
    setLocalPreferences({ ...localPreferences, categories: updated });
    onPreferencesChange({ ...localPreferences, categories: updated });
  };

  const handleStyleToggle = (styleId) => {
    const updated = localPreferences?.travelStyles?.includes(styleId)
      ? localPreferences?.travelStyles?.filter(id => id !== styleId)
      : [...localPreferences?.travelStyles, styleId];
    
    setLocalPreferences({ ...localPreferences, travelStyles: updated });
    onPreferencesChange({ ...localPreferences, travelStyles: updated });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="Settings" size={24} color="var(--color-primary)" strokeWidth={2.5} />
        <h2 className="text-xl font-bold text-foreground">Preferensi Perjalanan</h2>
      </div>
      <div className="space-y-6">
        <div>
          <Select
            label="Radius Pencarian Default"
            description="Jarak maksimal untuk mencari destinasi dari lokasi Anda"
            options={radiusOptions}
            value={localPreferences?.searchRadius}
            onChange={(value) => {
              setLocalPreferences({ ...localPreferences, searchRadius: value });
              onPreferencesChange({ ...localPreferences, searchRadius: value });
            }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Kategori Favorit
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {categoryPreferences?.map((category) => (
              <button
                key={category?.id}
                onClick={() => handleCategoryToggle(category?.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all duration-200 magnetic-snap ${
                  localPreferences?.categories?.includes(category?.id)
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted text-foreground border-border hover:border-primary/50'
                }`}
              >
                <Icon
                  name={category?.icon}
                  size={18}
                  strokeWidth={localPreferences?.categories?.includes(category?.id) ? 2.5 : 2}
                />
                <span className="text-sm font-medium">{category?.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <Select
            label="Range Budget"
            description="Preferensi budget untuk rekomendasi destinasi"
            options={budgetOptions}
            value={localPreferences?.budgetRange}
            onChange={(value) => {
              setLocalPreferences({ ...localPreferences, budgetRange: value });
              onPreferencesChange({ ...localPreferences, budgetRange: value });
            }}
          />
        </div>

        <div>
          <Select
            label="Transportasi Utama"
            description="Mode transportasi yang paling sering Anda gunakan"
            options={transportOptions}
            value={localPreferences?.transportation}
            onChange={(value) => {
              setLocalPreferences({ ...localPreferences, transportation: value });
              onPreferencesChange({ ...localPreferences, transportation: value });
            }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Gaya Perjalanan
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {travelStyles?.map((style) => (
              <button
                key={style?.id}
                onClick={() => handleStyleToggle(style?.id)}
                className={`flex flex-col items-center gap-2 px-4 py-3 rounded-lg border transition-all duration-200 magnetic-snap ${
                  localPreferences?.travelStyles?.includes(style?.id)
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted text-foreground border-border hover:border-primary/50'
                }`}
              >
                <Icon
                  name={style?.icon}
                  size={24}
                  strokeWidth={localPreferences?.travelStyles?.includes(style?.id) ? 2.5 : 2}
                />
                <span className="text-sm font-medium">{style?.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <Checkbox
            label="Pertimbangkan Aksesibilitas"
            description="Prioritaskan destinasi yang ramah untuk penyandang disabilitas"
            checked={localPreferences?.accessibility}
            onChange={(e) => {
              setLocalPreferences({ ...localPreferences, accessibility: e?.target?.checked });
              onPreferencesChange({ ...localPreferences, accessibility: e?.target?.checked });
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default TravelPreferences;