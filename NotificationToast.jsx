import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const NotificationToast = ({ message, type = 'info', duration = 5000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 300);
  };

  const getToastConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: 'CheckCircle',
          color: 'var(--color-success)',
          bgColor: 'bg-success',
          textColor: 'text-success-foreground',
        };
      case 'error':
        return {
          icon: 'XCircle',
          color: 'var(--color-error)',
          bgColor: 'bg-error',
          textColor: 'text-error-foreground',
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          color: 'var(--color-warning)',
          bgColor: 'bg-warning',
          textColor: 'text-warning-foreground',
        };
      default:
        return {
          icon: 'Info',
          color: 'var(--color-primary)',
          bgColor: 'bg-primary',
          textColor: 'text-primary-foreground',
        };
    }
  };

  const config = getToastConfig();

  if (!isVisible) return null;

  return (
    <div
      className={`fixed top-4 right-4 z-300 max-w-sm w-full transition-all duration-300 spring-transition ${
        isExiting ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0'
      }`}
    >
      <div className={`${config?.bgColor} ${config?.textColor} rounded-lg shadow-modal p-4 flex items-start gap-3`}>
        <Icon name={config?.icon} size={20} strokeWidth={2.5} />
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
        </div>
        <button
          onClick={handleClose}
          className="flex items-center justify-center w-6 h-6 rounded hover:bg-white/10 transition-colors duration-200"
        >
          <Icon name="X" size={16} />
        </button>
      </div>
    </div>
  );
};

export const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info', duration = 5000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev?.filter((toast) => toast?.id !== id));
  };

  const ToastContainer = () => (
    <>
      {toasts?.map((toast) => (
        <NotificationToast
          key={toast?.id}
          message={toast?.message}
          type={toast?.type}
          duration={toast?.duration}
          onClose={() => removeToast(toast?.id)}
        />
      ))}
    </>
  );

  return { showToast, ToastContainer };
};

export default NotificationToast;