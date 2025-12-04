import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const certifications = [
    {
      icon: 'Shield',
      title: 'Keamanan Data',
      description: 'Data lokasi Anda dienkripsi dan tidak dibagikan ke pihak ketiga',
    },
    {
      icon: 'Award',
      title: 'Tersertifikasi',
      description: 'Terdaftar di Kementerian Pariwisata dan Ekonomi Kreatif RI',
    },
    {
      icon: 'Users',
      title: 'Dipercaya 50.000+ Pengguna',
      description: 'Ribuan wisatawan telah merencanakan perjalanan mereka bersama kami',
    },
  ];

  return (
    <div className="bg-card rounded-2xl shadow-modal p-6 lg:p-8 max-w-2xl w-full mt-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="ShieldCheck" size={24} color="var(--color-success)" strokeWidth={2.5} />
        <h2 className="text-xl font-bold text-foreground">Privasi & Keamanan</h2>
      </div>
      <div className="space-y-4">
        {certifications?.map((cert, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-lg flex-shrink-0">
              <Icon name={cert?.icon} size={20} color="var(--color-success)" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">{cert?.title}</h3>
              <p className="text-sm text-muted-foreground">{cert?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-start gap-2">
          <Icon name="Info" size={16} color="var(--color-muted-foreground)" className="mt-0.5" />
          <p className="text-xs text-muted-foreground">
            Kami hanya menggunakan lokasi Anda untuk memberikan rekomendasi wisata. Anda dapat menonaktifkan akses lokasi kapan saja melalui pengaturan browser atau perangkat Anda.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;