import React from 'react';
import Icon from '../../../components/AppIcon';

const OperatingHours = ({ hours, seasonalInfo }) => {
  const currentDay = new Date()?.toLocaleDateString('id-ID', { weekday: 'long' });

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="Clock" size={20} color="var(--color-primary)" strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Jam Operasional</h2>
      </div>
      <div className="space-y-2">
        {hours?.map((schedule, index) => (
          <div
            key={index}
            className={`flex items-center justify-between py-2 px-3 rounded-lg transition-colors duration-200 ${
              schedule?.day === currentDay
                ? 'bg-primary/10' :'hover:bg-muted'
            }`}
          >
            <span className={`font-medium ${
              schedule?.day === currentDay ? 'text-primary' : 'text-foreground'
            }`}>
              {schedule?.day}
            </span>
            <span className={`text-sm ${
              schedule?.day === currentDay ? 'text-primary font-semibold' : 'text-muted-foreground'
            }`}>
              {schedule?.time}
            </span>
          </div>
        ))}
      </div>
      {seasonalInfo && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-start gap-2 p-3 bg-warning/10 rounded-lg">
            <Icon name="AlertCircle" size={18} color="var(--color-warning)" strokeWidth={2} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-warning mb-1">Informasi Musiman</p>
              <p className="text-sm text-muted-foreground">{seasonalInfo}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OperatingHours;