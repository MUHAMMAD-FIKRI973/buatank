import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ userData, onPhotoChange }) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20">
            <Image
              src={userData?.profileImage}
              alt={userData?.profileImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={onPhotoChange}
            className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors duration-200 magnetic-snap"
            aria-label="Change profile photo"
          >
            <Icon name="Camera" size={16} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-1">{userData?.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Icon name="MapPin" size={16} />
                <span className="text-sm">{userData?.location}</span>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName={isEditing ? "X" : "Edit"}
              iconPosition="left"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? "Batal" : "Edit Profil"}
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{userData?.stats?.destinationsVisited}</div>
              <div className="text-xs text-muted-foreground">Destinasi Dikunjungi</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{userData?.stats?.tripsCompleted}</div>
              <div className="text-xs text-muted-foreground">Perjalanan Selesai</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{userData?.stats?.reviewsWritten}</div>
              <div className="text-xs text-muted-foreground">Ulasan Ditulis</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;