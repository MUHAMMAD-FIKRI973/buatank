import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ReviewSection = ({ reviews, overallRating, totalReviews }) => {
  const [filter, setFilter] = useState('semua');

  const getSentimentConfig = (sentiment) => {
    const configs = {
      positif: { icon: 'ThumbsUp', color: 'var(--color-success)', bg: 'bg-success/10' },
      netral: { icon: 'Minus', color: 'var(--color-warning)', bg: 'bg-warning/10' },
      negatif: { icon: 'ThumbsDown', color: 'var(--color-error)', bg: 'bg-error/10' },
    };
    return configs?.[sentiment] || configs?.netral;
  };

  const filteredReviews = filter === 'semua' 
    ? reviews 
    : reviews?.filter(review => review?.sentiment === filter);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="MessageSquare" size={20} color="var(--color-primary)" strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Ulasan Pengunjung</h2>
      </div>
      <div className="flex items-center gap-6 mb-6 p-4 bg-muted rounded-lg">
        <div className="text-center">
          <div className="text-4xl font-bold text-foreground mb-1">{overallRating}</div>
          <div className="flex items-center gap-1 mb-1">
            {[1, 2, 3, 4, 5]?.map((star) => (
              <Icon
                key={star}
                name="Star"
                size={16}
                color="var(--color-warning)"
                fill={star <= Math.round(overallRating) ? "var(--color-warning)" : "none"}
                strokeWidth={2}
              />
            ))}
          </div>
          <div className="text-sm text-muted-foreground">{totalReviews} ulasan</div>
        </div>

        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1]?.map((rating) => {
            const count = reviews?.filter(r => Math.round(r?.rating) === rating)?.length;
            const percentage = (count / totalReviews) * 100;
            
            return (
              <div key={rating} className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground w-8">{rating}★</span>
                <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                  <div
                    className="h-full bg-warning transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-12 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['semua', 'positif', 'netral', 'negatif']?.map((filterOption) => (
          <button
            key={filterOption}
            onClick={() => setFilter(filterOption)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              filter === filterOption
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            {filterOption?.charAt(0)?.toUpperCase() + filterOption?.slice(1)}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        {filteredReviews?.map((review) => {
          const sentimentConfig = getSentimentConfig(review?.sentiment);
          
          return (
            <div key={review?.id} className="p-4 bg-muted rounded-lg">
              <div className="flex items-start gap-3 mb-3">
                <div className="relative w-10 h-10 flex-shrink-0 rounded-full overflow-hidden">
                  <Image
                    src={review?.userAvatar}
                    alt={review?.userAvatarAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-foreground">{review?.userName}</h4>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded ${sentimentConfig?.bg}`}>
                      <Icon name={sentimentConfig?.icon} size={14} color={sentimentConfig?.color} strokeWidth={2} />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5]?.map((star) => (
                        <Icon
                          key={star}
                          name="Star"
                          size={14}
                          color="var(--color-warning)"
                          fill={star <= review?.rating ? "var(--color-warning)" : "none"}
                          strokeWidth={2}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{review?.date}</span>
                  </div>

                  <p className="text-sm text-foreground leading-relaxed">{review?.comment}</p>

                  {review?.photos && review?.photos?.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {review?.photos?.map((photo, index) => (
                        <div key={index} className="relative w-16 h-16 rounded-lg overflow-hidden">
                          <Image
                            src={photo?.url}
                            alt={photo?.alt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReviewSection;