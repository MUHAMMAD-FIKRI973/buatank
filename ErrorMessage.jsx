import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ErrorMessage = ({ error, onRetry, onManualSearch }) => {
  const getErrorConfig = () => {
    switch (error) {
      case 'denied':
        return {
          icon: 'MapPinOff',
          title: 'Akses Lokasi Ditolak',
          description: 'Anda telah menolak akses lokasi. Untuk menggunakan fitur rekomendasi otomatis, silakan aktifkan izin lokasi di pengaturan browser Anda.',
          color: 'var(--color-error)',
          showRetry: true,
        };
      case 'unavailable':
        return {
          icon: 'WifiOff',
          title: 'Lokasi Tidak Tersedia',
          description: 'Layanan lokasi tidak tersedia di perangkat Anda. Pastikan GPS atau layanan lokasi telah diaktifkan.',
          color: 'var(--color-warning)',
          showRetry: true,
        };
      case 'timeout':
        return {
          icon: 'Clock',
          title: 'Waktu Habis',
          description: 'Permintaan lokasi memakan waktu terlalu lama. Silakan coba lagi atau gunakan pencarian manual.',
          color: 'var(--color-warning)',
          showRetry: true,
        };
      default:
        return {
          icon: 'AlertTriangle',
          title: 'Terjadi Kesalahan',
          description: 'Maaf, terjadi kesalahan saat mengakses lokasi Anda. Silakan coba lagi atau gunakan pencarian manual.',
          color: 'var(--color-error)',
          showRetry: true,
        };
    }
  };

  const config = getErrorConfig();

  return (
    <div className="bg-card rounded-2xl shadow-modal p-6 lg:p-8 max-w-2xl w-full">
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center w-20 h-20 bg-error/10 rounded-full mb-4">
          <Icon name={config?.icon} size={40} color={config?.color} strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">{config?.title}</h2>
        <p className="text-muted-foreground text-sm lg:text-base max-w-md mb-6">
          {config?.description}
        </p>

        <div className="w-full space-y-3">
          {config?.showRetry && (
            <Button
              variant="default"
              size="lg"
              fullWidth
              iconName="RotateCw"
              iconPosition="left"
              onClick={onRetry}
            >
              Coba Lagi
            </Button>
          )}
          <Button
            variant="outline"
            size="lg"
            fullWidth
            iconName="Search"
            iconPosition="left"
            onClick={onManualSearch}
          >
            Cari Manual
          </Button>
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg w-full">
          <div className="flex items-start gap-2">
            <Icon name="Lightbulb" size={16} color="var(--color-muted-foreground)" className="mt-0.5" />
            <div className="flex-1 text-left">
              <p className="text-xs font-semibold text-foreground mb-1">Tips:</p>
              <p className="text-xs text-muted-foreground">
                Untuk mengaktifkan lokasi, buka pengaturan browser &gt; Privasi &amp; Keamanan &gt; Izin Situs &gt; Lokasi, lalu izinkan akses untuk situs ini.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;