import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';


const PhotoGallery = ({ photos }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const openLightbox = (photo) => {
    setSelectedPhoto(photo);
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  const navigatePhoto = (direction) => {
    const currentIndex = photos?.findIndex((p) => p?.id === selectedPhoto?.id);
    const newIndex = direction === 'next'
      ? (currentIndex + 1) % photos?.length
      : (currentIndex - 1 + photos?.length) % photos?.length;
    setSelectedPhoto(photos?.[newIndex]);
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Icon name="Camera" size={24} color="var(--color-primary)" strokeWidth={2.5} />
            <h3 className="text-lg font-bold text-foreground">Galeri Foto Perjalanan</h3>
          </div>
          <span className="text-sm text-muted-foreground">{photos?.length} foto</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos?.map((photo) => (
            <button
              key={photo?.id}
              onClick={() => openLightbox(photo)}
              className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer"
            >
              <Image
                src={photo?.url}
                alt={photo?.alt}
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
                <Icon
                  name="ZoomIn"
                  size={32}
                  color="white"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
      {selectedPhoto && (
        <div className="fixed inset-0 z-300 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
          >
            <Icon name="X" size={24} color="white" />
          </button>

          <button
            onClick={() => navigatePhoto('prev')}
            className="absolute left-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
          >
            <Icon name="ChevronLeft" size={24} color="white" />
          </button>

          <button
            onClick={() => navigatePhoto('next')}
            className="absolute right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
          >
            <Icon name="ChevronRight" size={24} color="white" />
          </button>

          <div className="max-w-4xl w-full">
            <Image
              src={selectedPhoto?.url}
              alt={selectedPhoto?.alt}
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-4 text-center">
              <p className="text-white font-medium">{selectedPhoto?.location}</p>
              <p className="text-white/70 text-sm mt-1">{selectedPhoto?.date}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PhotoGallery;