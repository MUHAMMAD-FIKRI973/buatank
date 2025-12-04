import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingState = () => {
  return (
    <div className="bg-card rounded-2xl shadow-modal p-6 lg:p-8 max-w-2xl w-full">
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
          <Icon
            name="Loader2"
            size={40}
            color="var(--color-primary)"
            strokeWidth={2.5}
            className="animate-spin"
          />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Mendeteksi Lokasi...</h2>
        <p className="text-muted-foreground text-sm lg:text-base max-w-md">
          Mohon tunggu sebentar, kami sedang mengakses lokasi Anda untuk memberikan rekomendasi terbaik
        </p>

        <div className="mt-8 w-full space-y-3">
          {[1, 2, 3]?.map((index) => (
            <div key={index} className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg animate-pulse">
              <div className="w-10 h-10 bg-muted rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingState;