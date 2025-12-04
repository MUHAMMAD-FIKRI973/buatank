import React from 'react';
import Icon from '../../../components/AppIcon';

const TravelStatistics = ({ stats }) => {
  const statisticCards = [
    {
      id: 'destinations',
      label: 'Total Destinasi',
      value: stats?.totalDestinations,
      icon: 'MapPin',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10',
    },
    {
      id: 'trips',
      label: 'Total Perjalanan',
      value: stats?.totalTrips,
      icon: 'Plane',
      color: 'var(--color-success)',
      bgColor: 'bg-success/10',
    },
    {
      id: 'spending',
      label: 'Total Pengeluaran',
      value: stats?.totalSpending,
      icon: 'Wallet',
      color: 'var(--color-warning)',
      bgColor: 'bg-warning/10',
    },
    {
      id: 'favorites',
      label: 'Favorit',
      value: stats?.favoriteCount,
      icon: 'Heart',
      color: 'var(--color-error)',
      bgColor: 'bg-error/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statisticCards?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-all duration-200"
        >
          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${stat?.bgColor} mb-3`}>
            <Icon name={stat?.icon} size={24} color={stat?.color} strokeWidth={2.5} />
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">{stat?.value}</p>
          <p className="text-sm text-muted-foreground">{stat?.label}</p>
        </div>
      ))}
    </div>
  );
};

export default TravelStatistics;