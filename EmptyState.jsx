import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ onAddDestination }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <Icon name="MapPin" size={48} color="var(--color-primary)" strokeWidth={1.5} />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-3">
        Belum Ada Destinasi
      </h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        Mulai rencanakan perjalanan Anda dengan menambahkan destinasi wisata yang ingin dikunjungi
      </p>
      <Button
        variant="default"
        iconName="Plus"
        iconPosition="left"
        onClick={onAddDestination}
      >
        Tambah Destinasi
      </Button>
    </div>
  );
};

export default EmptyState;