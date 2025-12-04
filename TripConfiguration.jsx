import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TripConfiguration = ({ config, onConfigChange, onOptimize, onExport, onShare }) => {
  const tripDurations = [
    { value: 'half-day', label: 'Setengah Hari', icon: 'Sun', hours: 4 },
    { value: 'full-day', label: 'Satu Hari Penuh', icon: 'Sunrise', hours: 8 },
    { value: 'multi-day', label: 'Multi Hari', icon: 'Calendar', hours: 24 },
  ];

  const transportModes = [
    { value: 'car', label: 'Mobil', icon: 'Car' },
    { value: 'motorcycle', label: 'Motor', icon: 'Bike' },
    { value: 'public', label: 'Transportasi Umum', icon: 'Bus' },
    { value: 'walking', label: 'Jalan Kaki', icon: 'Footprints' },
  ];

  const startTimes = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 space-y-6">
      <div>
        <h3 className="font-semibold text-foreground text-lg mb-4 flex items-center gap-2">
          <Icon name="Settings" size={20} color="var(--color-primary)" />
          Konfigurasi Perjalanan
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Durasi Perjalanan
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {tripDurations?.map((duration) => (
                <button
                  key={duration?.value}
                  onClick={() => onConfigChange('duration', duration?.value)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all duration-200 magnetic-snap ${
                    config?.duration === duration?.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-muted text-foreground border-border hover:bg-muted/80'
                  }`}
                >
                  <Icon
                    name={duration?.icon}
                    size={18}
                    strokeWidth={config?.duration === duration?.value ? 2.5 : 2}
                  />
                  <div className="text-left">
                    <div className="text-sm font-medium">{duration?.label}</div>
                    <div className="text-xs opacity-80">{duration?.hours} jam</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Waktu Mulai
              </label>
              <select
                value={config?.startTime}
                onChange={(e) => onConfigChange('startTime', e?.target?.value)}
                className="w-full px-4 py-2 bg-muted text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {startTimes?.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Budget Maksimal
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  Rp
                </span>
                <input
                  type="number"
                  value={config?.budget}
                  onChange={(e) => onConfigChange('budget', e?.target?.value)}
                  placeholder="500000"
                  className="w-full pl-10 pr-4 py-2 bg-muted text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Mode Transportasi
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {transportModes?.map((mode) => (
                <button
                  key={mode?.value}
                  onClick={() => onConfigChange('transport', mode?.value)}
                  className={`flex flex-col items-center gap-2 px-3 py-3 rounded-lg border transition-all duration-200 magnetic-snap ${
                    config?.transport === mode?.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-muted text-foreground border-border hover:bg-muted/80'
                  }`}
                >
                  <Icon
                    name={mode?.icon}
                    size={20}
                    strokeWidth={config?.transport === mode?.value ? 2.5 : 2}
                  />
                  <span className="text-xs font-medium text-center">{mode?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-3 pt-4 border-t border-border">
        <Button
          variant="default"
          iconName="Sparkles"
          iconPosition="left"
          onClick={onOptimize}
          className="flex-1"
        >
          Optimalkan Rute
        </Button>
        <Button
          variant="outline"
          iconName="FileDown"
          iconPosition="left"
          onClick={onExport}
        >
          Export PDF
        </Button>
        <Button
          variant="outline"
          iconName="Share2"
          iconPosition="left"
          onClick={onShare}
        >
          Bagikan
        </Button>
      </div>
    </div>
  );
};

export default TripConfiguration;