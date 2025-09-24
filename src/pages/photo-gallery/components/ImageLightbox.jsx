import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImageLightbox = ({ images, currentIndex, isOpen, onClose, onNext, onPrev, currentLanguage }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const currentImage = images?.[currentIndex];

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      
      switch (e?.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          onPrev();
          break;
        case 'ArrowRight':
          onNext();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  // Handle touch gestures
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e?.targetTouches?.[0]?.clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e?.targetTouches?.[0]?.clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      onNext();
    } else if (isRightSwipe) {
      onPrev();
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentImage?.title?.[currentLanguage],
        text: currentImage?.description?.[currentLanguage],
        url: currentImage?.src
      });
    } else {
      navigator.clipboard?.writeText(currentImage?.src);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentImage?.src;
    link.download = `cafe-rahiq-${currentImage?.id}.jpg`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  if (!isOpen || !currentImage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent"
        >
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center space-x-4">
              <h3 className="font-heading font-semibold text-lg">
                {currentImage?.title?.[currentLanguage]}
              </h3>
              <span className="text-sm opacity-70 font-caption">
                {currentIndex + 1} / {images?.length}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                className="text-white hover:bg-white/20"
              >
                <Icon name="Share2" size={20} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDownload}
                className="text-white hover:bg-white/20"
              >
                <Icon name="Download" size={20} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Main Image Container */}
        <div 
          className="flex items-center justify-center h-full p-4 pt-20 pb-24"
          onClick={(e) => e?.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-5xl max-h-full"
          >
            <Image
              src={currentImage?.src}
              alt={currentImage?.title?.[currentLanguage]}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onLoad={() => setIsLoading(false)}
              onLoadStart={() => setIsLoading(true)}
            />
            
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white" />
              </div>
            )}
          </motion.div>
        </div>

        {/* Navigation Buttons */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 w-12 h-12"
          disabled={currentIndex === 0}
        >
          <Icon name="ChevronLeft" size={24} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 w-12 h-12"
          disabled={currentIndex === images?.length - 1}
        >
          <Icon name="ChevronRight" size={24} />
        </Button>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent"
        >
          <div className="max-w-4xl mx-auto text-center text-white">
            <p className="font-body text-sm opacity-90 mb-2">
              {currentImage?.description?.[currentLanguage]}
            </p>
            <div className="flex items-center justify-center space-x-4 text-xs opacity-70">
              <div className="flex items-center space-x-1">
                <Icon name="Calendar" size={14} />
                <span className="font-caption">{currentImage?.date}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Tag" size={14} />
                <span className="font-caption capitalize">{currentImage?.category}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Thumbnail Strip */}
        <div className="absolute bottom-20 left-0 right-0 px-4">
          <div className="flex justify-center space-x-2 overflow-x-auto pb-2">
            {images?.map((image, index) => (
              <button
                key={image?.id}
                onClick={() => onNext(index - currentIndex)}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  index === currentIndex 
                    ? 'border-white shadow-lg' 
                    : 'border-transparent opacity-60 hover:opacity-80'
                }`}
              >
                <Image
                  src={image?.src}
                  alt={image?.title?.[currentLanguage]}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ImageLightbox;