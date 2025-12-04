import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const LocationStatus = () => {
  const [locationStatus, setLocationStatus] = useState('detecting');
  const [locationName, setLocationName] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    checkLocationPermission();
  }, []);

  const checkLocationPermission = () => {
    if ('geolocation' in navigator) {
      navigator.permissions?.query({ name: 'geolocation' })?.then((result) => {
        if (result?.state === 'granted') {
          getCurrentLocation();
        } else if (result?.state === 'prompt') {
          setLocationStatus('prompt');
        } else {
          setLocationStatus('denied');
        }
      });
    } else {
      setLocationStatus('unavailable');
    }
  };

  const getCurrentLocation = () => {
    setIsRefreshing(true);
    setLocationStatus('detecting');
    
    navigator.geolocation?.getCurrentPosition(
      (position) => {
        setLocationStatus('granted');
        setLocationName('Jakarta, Indonesia');
        setIsRefreshing(false);
      },
      (error) => {
        setLocationStatus('error');
        setIsRefreshing(false);
      }
    );
  };

  const handleRefresh = () => {
    if (locationStatus === 'granted') {
      getCurrentLocation();
    } else if (locationStatus === 'denied' || locationStatus === 'prompt') {
      checkLocationPermission();
    }
  };

  const getStatusConfig = () => {
    switch (locationStatus) {
      case 'granted':
        return {
          icon: 'MapPin',
          color: 'var(--color-success)',
          text: locationName,
          bgColor: 'bg-success/10',
        };
      case 'detecting':
        return {
          icon: 'Loader2',
          color: 'var(--color-primary)',
          text: 'Mendeteksi lokasi...',
          bgColor: 'bg-primary/10',
          animate: true,
        };
      case 'denied':
        return {
          icon: 'MapPinOff',
          color: 'var(--color-error)',
          text: 'Lokasi ditolak',
          bgColor: 'bg-error/10',
        };
      case 'prompt':
        return {
          icon: 'MapPin',
          color: 'var(--color-warning)',
          text: 'Izinkan lokasi',
          bgColor: 'bg-warning/10',
        };
      default:
        return {
          icon: 'MapPinOff',
          color: 'var(--color-muted-foreground)',
          text: 'Lokasi tidak tersedia',
          bgColor: 'bg-muted',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleRefresh}
        disabled={isRefreshing}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 magnetic-snap ${config?.bgColor} hover:opacity-80 disabled:opacity-50`}
        title={config?.text}
      >
        <Icon
          name={config?.icon}
          size={18}
          color={config?.color}
          strokeWidth={2}
          className={config?.animate ? 'animate-spin' : ''}
        />
        <span className="hidden md:inline text-sm font-medium" style={{ color: config?.color }}>
          {config?.text}
        </span>
      </button>
    </div>
  );
};

export default LocationStatus;