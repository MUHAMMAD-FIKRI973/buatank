import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RatingModal = ({ trip, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit({ tripId: trip?.id, rating, review });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-300 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">Beri Rating Perjalanan</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-foreground mb-2">{trip?.title}</p>
          <p className="text-xs text-muted-foreground">{trip?.date}</p>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-foreground mb-3">Rating Anda</p>
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5]?.map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform duration-200 hover:scale-110"
              >
                <Icon
                  name="Star"
                  size={40}
                  color="var(--color-warning)"
                  fill={star <= (hoveredRating || rating) ? 'var(--color-warning)' : 'none'}
                  strokeWidth={2}
                />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-center text-sm text-muted-foreground mt-2">
              {rating === 1 && 'Sangat Buruk'}
              {rating === 2 && 'Buruk'}
              {rating === 3 && 'Cukup'}
              {rating === 4 && 'Baik'}
              {rating === 5 && 'Sangat Baik'}
            </p>
          )}
        </div>

        <div className="mb-6">
          <Input
            label="Ulasan (Opsional)"
            type="text"
            placeholder="Bagikan pengalaman perjalanan Anda..."
            value={review}
            onChange={(e) => setReview(e?.target?.value)}
            description="Ulasan Anda akan membantu traveler lain"
          />
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} fullWidth>
            Batal
          </Button>
          <Button
            variant="default"
            onClick={handleSubmit}
            disabled={rating === 0}
            fullWidth
          >
            Kirim Rating
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RatingModal;