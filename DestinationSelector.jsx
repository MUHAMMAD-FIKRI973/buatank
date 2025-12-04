import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const DestinationSelector = ({ availableDestinations, selectedIds, onAdd, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'Semua', icon: 'Grid3x3' },
    { value: 'wisata', label: 'Wisata', icon: 'Palmtree' },
    { value: 'kuliner', label: 'Kuliner', icon: 'UtensilsCrossed' },
    { value: 'budaya', label: 'Budaya', icon: 'Landmark' },
    { value: 'belanja', label: 'Belanja', icon: 'ShoppingBag' },
  ];

  const filteredDestinations = availableDestinations?.filter((dest) => {
    const matchesSearch = dest?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || dest?.category === selectedCategory;
    const notSelected = !selectedIds?.includes(dest?.id);
    return matchesSearch && matchesCategory && notSelected;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    })?.format(amount);
  };

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-card rounded-lg shadow-modal w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Icon name="Plus" size={24} color="var(--color-primary)" />
            Tambah Destinasi
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted transition-colors duration-200"
            aria-label="Tutup"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <div className="p-4 md:p-6 border-b border-border space-y-4">
          <div className="relative">
            <Icon
              name="Search"
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              placeholder="Cari destinasi..."
              className="w-full pl-10 pr-4 py-2 bg-muted text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories?.map((category) => (
              <button
                key={category?.value}
                onClick={() => setSelectedCategory(category?.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-200 magnetic-snap ${
                  selectedCategory === category?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                <Icon
                  name={category?.icon}
                  size={16}
                  strokeWidth={selectedCategory === category?.value ? 2.5 : 2}
                />
                <span className="text-sm font-medium">{category?.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {filteredDestinations?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Icon name="SearchX" size={48} color="var(--color-muted-foreground)" />
              <p className="text-muted-foreground mt-4">Tidak ada destinasi ditemukan</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDestinations?.map((destination) => (
                <div
                  key={destination?.id}
                  className="bg-muted rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all duration-200"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={destination?.image}
                      alt={destination?.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-warning/90 text-warning-foreground rounded-lg">
                      <Icon name="Star" size={14} fill="currentColor" />
                      <span className="text-sm font-semibold">{destination?.rating}</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-2">{destination?.name}</h3>
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon name="MapPin" size={14} />
                        <span>{destination?.distance}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon name="Wallet" size={14} />
                        <span>{formatCurrency(destination?.cost)}</span>
                      </div>
                    </div>
                    <Button
                      variant="default"
                      iconName="Plus"
                      iconPosition="left"
                      onClick={() => onAdd(destination)}
                      fullWidth
                    >
                      Tambahkan
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DestinationSelector;