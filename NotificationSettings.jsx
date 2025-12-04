import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationSettings = ({ notifications, onNotificationsChange }) => {
  const [localNotifications, setLocalNotifications] = useState(notifications);

  const notificationTypes = [
    {
      id: 'tripReminders',
      label: 'Pengingat Perjalanan',
      description: 'Dapatkan notifikasi untuk perjalanan yang akan datang',
      icon: 'Bell'
    },
    {
      id: 'weatherAlerts',
      label: 'Peringatan Cuaca',
      description: 'Notifikasi tentang perubahan cuaca di destinasi Anda',
      icon: 'CloudRain'
    },
    {
      id: 'newRecommendations',
      label: 'Rekomendasi Baru',
      description: 'Destinasi baru yang sesuai dengan preferensi Anda',
      icon: 'Sparkles'
    },
    {
      id: 'priceAlerts',
      label: 'Peringatan Harga',
      description: 'Notifikasi saat ada diskon atau promo khusus',
      icon: 'Tag'
    },
    {
      id: 'socialUpdates',
      label: 'Update Sosial',
      description: 'Aktivitas dari teman dan grup perjalanan',
      icon: 'Users'
    },
    {
      id: 'promotional',
      label: 'Promosi & Penawaran',
      description: 'Penawaran khusus dan promosi dari partner',
      icon: 'Gift'
    }
  ];

  const handleToggle = (notificationId) => {
    const updated = {
      ...localNotifications,
      [notificationId]: !localNotifications?.[notificationId]
    };
    setLocalNotifications(updated);
    onNotificationsChange(updated);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="Bell" size={24} color="var(--color-primary)" strokeWidth={2.5} />
        <h2 className="text-xl font-bold text-foreground">Pengaturan Notifikasi</h2>
      </div>
      <div className="space-y-4">
        {notificationTypes?.map((notification) => (
          <div
            key={notification?.id}
            className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-200"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 flex-shrink-0">
              <Icon name={notification?.icon} size={20} color="var(--color-primary)" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <Checkbox
                label={notification?.label}
                description={notification?.description}
                checked={localNotifications?.[notification?.id]}
                onChange={() => handleToggle(notification?.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationSettings;