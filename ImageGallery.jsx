import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ImageGallery = ({ images, destinationName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images?.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images?.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <div className="relative w-full h-64 md:h-96 lg:h-[500px] bg-muted overflow-hidden rounded-lg">
        <Image
          src={images?.[currentIndex]?.url}
          alt={images?.[currentIndex]?.alt}
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <button
          onClick={handlePrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/90 hover:bg-white rounded-full transition-all duration-200 magnetic-snap"
          aria-label="Previous image"
        >
          <Icon name="ChevronLeft" size={24} color="var(--color-foreground)" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/90 hover:bg-white rounded-full transition-all duration-200 magnetic-snap"
          aria-label="Next image"
        >
          <Icon name="ChevronRight" size={24} color="var(--color-foreground)" />
        </button>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-lg">
            <Icon name="Camera" size={16} color="white" />
            <span className="text-white text-sm font-medium">
              {currentIndex + 1} / {images?.length}
            </span>
          </div>

          <button
            onClick={() => setIsFullscreen(true)}
            className="flex items-center gap-2 bg-black/60 backdrop-blur-sm hover:bg-black/80 px-3 py-2 rounded-lg transition-colors duration-200"
          >
            <Icon name="Maximize2" size={16} color="white" />
            <span className="text-white text-sm font-medium hidden md:inline">Layar Penuh</span>
          </button>
        </div>
      </div>
      <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
        {images?.map((image, index) => (
          <button
            key={index}
            onClick={() => handleThumbnailClick(index)}
            className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all duration-200 ${
              index === currentIndex
                ? 'ring-2 ring-primary ring-offset-2' :'opacity-60 hover:opacity-100'
            }`}
          >
            <Image
              src={image?.url}
              alt={image?.alt}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
      {isFullscreen && (
        <div className="fixed inset-0 z-300 bg-black flex items-center justify-center">
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200"
          >
            <Icon name="X" size={24} color="white" />
          </button>
          
          <Image
            src={images?.[currentIndex]?.url}
            alt={images?.[currentIndex]?.alt}
            className="max-w-full max-h-full object-contain"
          />

          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200"
          >
            <Icon name="ChevronLeft" size={28} color="white" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200"
          >
            <Icon name="ChevronRight" size={28} color="white" />
          </button>
        </div>
      )}
    </>
  );
};

export default ImageGallery;