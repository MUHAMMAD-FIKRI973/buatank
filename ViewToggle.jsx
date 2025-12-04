import React from 'react';

import Button from '../../../components/ui/Button';

const ViewToggle = ({ currentView, onViewChange }) => {
  return (
    <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
      <Button
        variant={currentView === 'map' ? 'default' : 'ghost'}
        size="sm"
        iconName="Map"
        iconPosition="left"
        onClick={() => onViewChange('map')}
        className="flex-1"
      >
        Peta
      </Button>
      <Button
        variant={currentView === 'list' ? 'default' : 'ghost'}
        size="sm"
        iconName="List"
        iconPosition="left"
        onClick={() => onViewChange('list')}
        className="flex-1"
      >
        Daftar
      </Button>
    </div>
  );
};

export default ViewToggle;