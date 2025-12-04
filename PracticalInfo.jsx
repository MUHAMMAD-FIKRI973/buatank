import React from 'react';
import Icon from '../../../components/AppIcon';

const PracticalInfo = ({ visitDuration, crowdLevel, parking, transportation, safety }) => {
  const getCrowdLevelConfig = (level) => {
    const configs = {
      rendah: { color: 'var(--color-success)', bg: 'bg-success/10', text: 'Sepi' },
      sedang: { color: 'var(--color-warning)', bg: 'bg-warning/10', text: 'Ramai' },
      tinggi: { color: 'var(--color-error)', bg: 'bg-error/10', text: 'Sangat Ramai' },
    };
    return configs?.[level] || configs?.sedang;
  };

  const crowdConfig = getCrowdLevelConfig(crowdLevel);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="Info" size={20} color="var(--color-primary)" strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Informasi Praktis</h2>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div className="flex items-center gap-3">
            <Icon name="Timer" size={20} color="var(--color-foreground)" strokeWidth={2} />
            <span className="text-sm font-medium text-foreground">Durasi Kunjungan</span>
          </div>
          <span className="text-sm font-semibold text-primary">{visitDuration}</span>
        </div>

        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div className="flex items-center gap-3">
            <Icon name="Users" size={20} color="var(--color-foreground)" strokeWidth={2} />
            <span className="text-sm font-medium text-foreground">Tingkat Keramaian</span>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-lg ${crowdConfig?.bg}`}>
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: crowdConfig?.color }} />
            <span className="text-sm font-semibold" style={{ color: crowdConfig?.color }}>
              {crowdConfig?.text}
            </span>
          </div>
        </div>

        <div className="p-4 bg-muted rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <Icon name="ParkingCircle" size={20} color="var(--color-foreground)" strokeWidth={2} />
            <span className="text-sm font-medium text-foreground">Parkir</span>
          </div>
          <p className="text-sm text-muted-foreground ml-8">{parking}</p>
        </div>

        <div className="p-4 bg-muted rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <Icon name="Bus" size={20} color="var(--color-foreground)" strokeWidth={2} />
            <span className="text-sm font-medium text-foreground">Transportasi</span>
          </div>
          <p className="text-sm text-muted-foreground ml-8">{transportation}</p>
        </div>

        <div className="p-4 bg-success/10 rounded-lg border border-success/20">
          <div className="flex items-start gap-3">
            <Icon name="ShieldCheck" size={20} color="var(--color-success)" strokeWidth={2} className="flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-sm font-medium text-success block mb-1">Informasi Keamanan</span>
              <p className="text-sm text-muted-foreground">{safety}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticalInfo;