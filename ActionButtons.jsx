import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const ActionButtons = ({ destinationName }) => {
  const navigate = useNavigate();

  const handleAddToItinerary = () => {
    navigate('/itinerary-planner');
  };

  const handleGetDirections = () => {
    // Mock functionality - would integrate with maps
    alert('Membuka petunjuk arah...');
  };

  const handleShare = () => {
    // Mock functionality - would integrate with share API
    alert('Berbagi destinasi via WhatsApp...');
  };

  return (
    <div className="sticky bottom-0 lg:bottom-auto bg-card border-t lg:border border-border p-4 lg:rounded-lg">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Button
          variant="default"
          fullWidth
          iconName="Plus"
          iconPosition="left"
          onClick={handleAddToItinerary}
        >
          Tambah ke Rencana
        </Button>

        <Button
          variant="outline"
          fullWidth
          iconName="Navigation"
          iconPosition="left"
          onClick={handleGetDirections}
        >
          Petunjuk Arah
        </Button>

        <Button
          variant="outline"
          fullWidth
          iconName="Share2"
          iconPosition="left"
          onClick={handleShare}
        >
          Bagikan
        </Button>

        <Button
          variant="outline"
          fullWidth
          iconName="Heart"
          iconPosition="left"
        >
          Simpan
        </Button>
      </div>
    </div>
  );
};

export default ActionButtons;