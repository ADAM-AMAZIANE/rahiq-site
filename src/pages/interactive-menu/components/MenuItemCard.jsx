import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MenuItemCard = ({ item, currentLanguage, onFavoriteToggle, onShare }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price)?.replace('MAD', 'MAD');
  };

  const getDietaryIcons = (dietary) => {
    const iconMap = {
      vegetarian: { icon: 'Leaf', color: 'text-green-600' },
      vegan: { icon: 'Sprout', color: 'text-green-700' },
      glutenFree: { icon: 'Wheat', color: 'text-amber-600' },
      dairyFree: { icon: 'Milk', color: 'text-blue-600' },
      spicy: { icon: 'Flame', color: 'text-red-600' },
      organic: { icon: 'Leaf', color: 'text-emerald-600' }
    };
    return dietary?.map(diet => iconMap?.[diet])?.filter(Boolean);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: item?.name?.[currentLanguage],
        text: item?.description?.[currentLanguage],
        url: window.location?.href
      });
    } else {
      onShare(item);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-card rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Featured Badge */}
      {item?.featured && (
        <div className="absolute top-3 left-3 z-10">
          <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium font-body flex items-center space-x-1">
            <Icon name="Star" size={12} />
            <span>
              {currentLanguage === 'fr' ? 'Recommandé' : 
               currentLanguage === 'ar' ? 'موصى به' : 'Featured'}
            </span>
          </div>
        </div>
      )}
      {/* New Badge */}
      {item?.isNew && (
        <div className="absolute top-3 right-3 z-10">
          <div className="bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium font-body flex items-center space-x-1">
            <Icon name="Sparkles" size={12} />
            <span>
              {currentLanguage === 'fr' ? 'Nouveau' : 
               currentLanguage === 'ar' ? 'جديد' : 'New'}
            </span>
          </div>
        </div>
      )}
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={item?.image}
          alt={item?.name?.[currentLanguage]}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/40 flex items-center justify-center"
        >
          <div className="flex space-x-2">
            <Button
              variant="secondary"
              size="sm"
              iconName="Heart"
              onClick={() => onFavoriteToggle(item?.id)}
              className={`${item?.isFavorite ? 'text-red-500' : ''}`}
            />
            <Button
              variant="secondary"
              size="sm"
              iconName="Share2"
              onClick={handleShare}
            />
          </div>
        </motion.div>

        {/* Dietary Icons */}
        {item?.dietary && item?.dietary?.length > 0 && (
          <div className="absolute bottom-3 left-3 flex space-x-1">
            {getDietaryIcons(item?.dietary)?.map((diet, index) => (
              <div
                key={index}
                className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center"
              >
                <Icon name={diet?.icon} size={12} className={diet?.color} />
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold font-heading text-foreground text-lg leading-tight">
              {item?.name?.[currentLanguage]}
            </h3>
            {item?.subtitle && (
              <p className="text-sm text-text-secondary font-caption mt-1">
                {item?.subtitle?.[currentLanguage]}
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="text-lg font-bold font-body text-primary">
              {formatPrice(item?.price)}
            </div>
            {item?.originalPrice && item?.originalPrice > item?.price && (
              <div className="text-sm text-text-secondary line-through">
                {formatPrice(item?.originalPrice)}
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-text-secondary font-body leading-relaxed line-clamp-2">
          {item?.description?.[currentLanguage]}
        </p>

        {/* Ingredients/Details */}
        {item?.ingredients && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: isHovered ? 'auto' : 0, 
              opacity: isHovered ? 1 : 0 
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-text-secondary font-caption">
                <span className="font-medium">
                  {currentLanguage === 'fr' ? 'Ingrédients: ' : 
                   currentLanguage === 'ar' ? 'المكونات: ' : 'Ingredients: '}
                </span>
                {item?.ingredients?.[currentLanguage]}
              </p>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2">
          {/* Rating */}
          {item?.rating && (
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} className="text-amber-500 fill-current" />
              <span className="text-sm font-medium font-body text-foreground">
                {item?.rating?.toFixed(1)}
              </span>
              <span className="text-xs text-text-secondary">
                ({item?.reviewCount})
              </span>
            </div>
          )}

          {/* Preparation Time */}
          {item?.prepTime && (
            <div className="flex items-center space-x-1 text-text-secondary">
              <Icon name="Clock" size={14} />
              <span className="text-xs font-caption">{item?.prepTime} min</span>
            </div>
          )}

          {/* Spice Level */}
          {item?.spiceLevel && (
            <div className="flex items-center space-x-1">
              {[...Array(3)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Flame"
                  size={12}
                  className={i < item?.spiceLevel ? 'text-red-500' : 'text-muted'}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Quick Action Button */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ 
          y: isHovered ? 0 : 20, 
          opacity: isHovered ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 right-4"
      >
        <Button
          variant="default"
          size="sm"
          iconName="Plus"
          onClick={() => console.log('Add to order:', item?.id)}
        >
          {currentLanguage === 'fr' ? 'Ajouter' : 
           currentLanguage === 'ar' ? 'إضافة' : 'Add'}
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default MenuItemCard;