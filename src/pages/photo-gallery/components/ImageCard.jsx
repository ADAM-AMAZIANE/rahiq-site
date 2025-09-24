import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ImageCard = ({ image, onImageClick, index, currentLanguage }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  const handleShare = (e) => {
    e?.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: image?.title?.[currentLanguage],
        text: image?.description?.[currentLanguage],
        url: image?.src
      });
    } else {
      navigator.clipboard?.writeText(image?.src);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group cursor-pointer overflow-hidden rounded-xl bg-card shadow-warm-sm hover:shadow-warm-lg transition-all duration-300"
      onClick={() => onImageClick(image)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ height: `${image?.height}px` }}
    >
      {/* Loading Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-muted animate-pulse">
          <div className="w-full h-full bg-gradient-to-r from-muted via-background to-muted animate-shimmer" />
        </div>
      )}
      {/* Image */}
      <Image
        src={image?.src}
        alt={image?.title?.[currentLanguage]}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        onLoad={handleImageLoad}
        loading="lazy"
      />
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
      />
      {/* Content Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 p-4 text-white"
      >
        <h3 className="font-heading font-semibold text-lg mb-1">
          {image?.title?.[currentLanguage]}
        </h3>
        <p className="font-body text-sm opacity-90 mb-3 line-clamp-2">
          {image?.description?.[currentLanguage]}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs opacity-80">
            <Icon name="Calendar" size={14} />
            <span className="font-caption">{image?.date}</span>
          </div>
          
          <button
            onClick={handleShare}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
            aria-label="Share image"
          >
            <Icon name="Share2" size={16} />
          </button>
        </div>
      </motion.div>
      {/* Category Badge */}
      <div className="absolute top-3 left-3">
        <span className={`px-2 py-1 text-xs font-medium font-caption rounded-full ${
          image?.category === 'interior' ? 'bg-accent/90 text-accent-foreground' :
          image?.category === 'food' ? 'bg-success/90 text-success-foreground' :
          image?.category === 'beverages' ? 'bg-warning/90 text-warning-foreground' :
          image?.category === 'events' ? 'bg-primary/90 text-primary-foreground' :
          'bg-secondary/90 text-secondary-foreground'
        }`}>
          {image?.category === 'interior' ? 
            (currentLanguage === 'fr' ? 'Intérieur' : currentLanguage === 'ar' ? 'الداخل' : 'Interior') :
           image?.category === 'food' ?
            (currentLanguage === 'fr' ? 'Nourriture' : currentLanguage === 'ar' ? 'طعام' : 'Food') :
           image?.category === 'beverages' ?
            (currentLanguage === 'fr' ? 'Boissons' : currentLanguage === 'ar' ? 'مشروبات' : 'Beverages') :
           image?.category === 'events' ?
            (currentLanguage === 'fr' ? 'Événements' : currentLanguage === 'ar' ? 'أحداث' : 'Events') :
            (currentLanguage === 'fr' ? 'Clients' : currentLanguage === 'ar' ? 'عملاء' : 'Customers')
          }
        </span>
      </div>
      {/* Zoom Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
        transition={{ duration: 0.3 }}
        className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full"
      >
        <Icon name="ZoomIn" size={16} className="text-white" />
      </motion.div>
    </motion.div>
  );
};

export default ImageCard;