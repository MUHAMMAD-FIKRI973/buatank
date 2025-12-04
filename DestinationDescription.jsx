import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DestinationDescription = ({ description, highlights }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 300;
  const shouldTruncate = description?.length > maxLength;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="FileText" size={20} color="var(--color-primary)" strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Tentang Destinasi</h2>
      </div>
      <div className="prose prose-sm max-w-none">
        <p className="text-foreground leading-relaxed whitespace-pre-line">
          {shouldTruncate && !isExpanded
            ? `${description?.substring(0, maxLength)}...`
            : description}
        </p>

        {shouldTruncate && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 mt-3 text-primary hover:text-primary/80 font-medium transition-colors duration-200"
          >
            <span>{isExpanded ? 'Tampilkan Lebih Sedikit' : 'Baca Selengkapnya'}</span>
            <Icon
              name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
              size={18}
              color="var(--color-primary)"
              strokeWidth={2}
            />
          </button>
        )}
      </div>
      {highlights && highlights?.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <h3 className="text-lg font-semibold text-foreground mb-3">Highlight Utama</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {highlights?.map((highlight, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <Icon name="CheckCircle" size={18} color="var(--color-success)" strokeWidth={2} className="flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationDescription;