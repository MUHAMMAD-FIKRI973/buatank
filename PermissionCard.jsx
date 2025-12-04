import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PermissionCard = ({ onAllowLocation, onManualSearch, isLoading }) => {
  const features = [
    {
      icon: 'MapPin',
      title: 'Rekomendasi Otomatis',
      description: 'Temukan destinasi wisata terdekat secara otomatis berdasarkan lokasi Anda',
    },
    {
      icon: 'Sparkles',
      title: 'Personalisasi AI',
      description: 'Dapatkan saran perjalanan yang disesuaikan dengan preferensi dan budget Anda',
    },
    {
      icon: 'Route',
      title: 'Rute Optimal',
      description: 'Sistem akan merencanakan rute terbaik dengan estimasi waktu dan biaya perjalanan',
    },
    {
      icon: 'TrendingUp',
      title: 'Destinasi Trending',
      description: 'Akses informasi tempat wisata populer dan tersembunyi di sekitar Anda',
    },
  ];

  return (
    <div className="bg-card rounded-2xl shadow-modal p-6 lg:p-8 max-w-2xl w-full">
      <div className="flex flex-col items-center text-center mb-6">
        <div className="flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
          <Icon name="MapPin" size={40} color="var(--color-primary)" strokeWidth={2.5} />
        </div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
          Izinkan Akses Lokasi
        </h1>
        <p className="text-muted-foreground text-sm lg:text-base max-w-md">
          Untuk memberikan rekomendasi wisata terbaik, kami memerlukan akses ke lokasi Anda
        </p>
      </div>
      <div className="space-y-4 mb-8">
        {features?.map((feature, index) => (
          <div key={index} className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg flex-shrink-0">
              <Icon name={feature?.icon} size={20} color="var(--color-primary)" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">{feature?.title}</h3>
              <p className="text-sm text-muted-foreground">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <Button
          variant="default"
          size="lg"
          fullWidth
          iconName="MapPin"
          iconPosition="left"
          loading={isLoading}
          onClick={onAllowLocation}
        >
          Izinkan Lokasi
        </Button>
        <Button
          variant="outline"
          size="lg"
          fullWidth
          iconName="Search"
          iconPosition="left"
          onClick={onManualSearch}
          disabled={isLoading}
        >
          Cari Manual
        </Button>
      </div>
    </div>
  );
};

export default PermissionCard;