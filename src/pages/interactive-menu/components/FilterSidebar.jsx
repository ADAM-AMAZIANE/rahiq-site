import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFilterChange, 
  onClearFilters, 
  currentLanguage 
}) => {
  const filterLabels = {
    fr: {
      title: 'Filtres',
      dietary: 'Préférences alimentaires',
      priceRange: 'Gamme de prix',
      popularity: 'Popularité',
      clearAll: 'Effacer tout',
      apply: 'Appliquer',
      vegetarian: 'Végétarien',
      vegan: 'Végétalien',
      glutenFree: 'Sans gluten',
      dairyFree: 'Sans lactose',
      spicy: 'Épicé',
      organic: 'Bio',
      lowPrice: '< 50 MAD',
      midPrice: '50-100 MAD',
      highPrice: '> 100 MAD',
      mostPopular: 'Plus populaire',
      recommended: 'Recommandé',
      newItems: 'Nouveautés'
    },
    ar: {
      title: 'المرشحات',
      dietary: 'التفضيلات الغذائية',
      priceRange: 'نطاق السعر',
      popularity: 'الشعبية',
      clearAll: 'مسح الكل',
      apply: 'تطبيق',
      vegetarian: 'نباتي',
      vegan: 'نباتي صرف',
      glutenFree: 'خالي من الغلوتين',
      dairyFree: 'خالي من اللاكتوز',
      spicy: 'حار',
      organic: 'عضوي',
      lowPrice: '< 50 درهم',
      midPrice: '50-100 درهم',
      highPrice: '> 100 درهم',
      mostPopular: 'الأكثر شعبية',
      recommended: 'موصى به',
      newItems: 'جديد'
    },
    en: {
      title: 'Filters',
      dietary: 'Dietary Preferences',
      priceRange: 'Price Range',
      popularity: 'Popularity',
      clearAll: 'Clear All',
      apply: 'Apply',
      vegetarian: 'Vegetarian',
      vegan: 'Vegan',
      glutenFree: 'Gluten Free',
      dairyFree: 'Dairy Free',
      spicy: 'Spicy',
      organic: 'Organic',
      lowPrice: '< 50 MAD',
      midPrice: '50-100 MAD',
      highPrice: '> 100 MAD',
      mostPopular: 'Most Popular',
      recommended: 'Recommended',
      newItems: 'New Items'
    }
  };

  const labels = filterLabels?.[currentLanguage];

  const dietaryOptions = [
    { id: 'vegetarian', label: labels?.vegetarian, icon: 'Leaf' },
    { id: 'vegan', label: labels?.vegan, icon: 'Sprout' },
    { id: 'glutenFree', label: labels?.glutenFree, icon: 'Wheat' },
    { id: 'dairyFree', label: labels?.dairyFree, icon: 'Milk' },
    { id: 'spicy', label: labels?.spicy, icon: 'Flame' },
    { id: 'organic', label: labels?.organic, icon: 'Leaf' }
  ];

  const priceOptions = [
    { id: 'low', label: labels?.lowPrice, range: [0, 50] },
    { id: 'mid', label: labels?.midPrice, range: [50, 100] },
    { id: 'high', label: labels?.highPrice, range: [100, 999] }
  ];

  const popularityOptions = [
    { id: 'popular', label: labels?.mostPopular, icon: 'TrendingUp' },
    { id: 'recommended', label: labels?.recommended, icon: 'Star' },
    { id: 'new', label: labels?.newItems, icon: 'Sparkles' }
  ];

  const handleDietaryChange = (optionId, checked) => {
    const newDietary = checked 
      ? [...filters?.dietary, optionId]
      : filters?.dietary?.filter(item => item !== optionId);
    onFilterChange({ ...filters, dietary: newDietary });
  };

  const handlePriceChange = (optionId, checked) => {
    const newPrice = checked 
      ? [...filters?.priceRange, optionId]
      : filters?.priceRange?.filter(item => item !== optionId);
    onFilterChange({ ...filters, priceRange: newPrice });
  };

  const handlePopularityChange = (optionId, checked) => {
    const newPopularity = checked 
      ? [...filters?.popularity, optionId]
      : filters?.popularity?.filter(item => item !== optionId);
    onFilterChange({ ...filters, popularity: newPopularity });
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h3 className="text-lg font-semibold font-heading text-foreground">{labels?.title}</h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
        >
          <Icon name="X" size={20} />
        </button>
      </div>

      {/* Filters Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Dietary Preferences */}
        <div>
          <h4 className="text-sm font-semibold font-body text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Leaf" size={16} />
            <span>{labels?.dietary}</span>
          </h4>
          <div className="space-y-3">
            {dietaryOptions?.map((option) => (
              <Checkbox
                key={option?.id}
                label={
                  <div className="flex items-center space-x-2">
                    <Icon name={option?.icon} size={14} />
                    <span className="text-sm">{option?.label}</span>
                  </div>
                }
                checked={filters?.dietary?.includes(option?.id)}
                onChange={(e) => handleDietaryChange(option?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="text-sm font-semibold font-body text-foreground mb-4 flex items-center space-x-2">
            <Icon name="DollarSign" size={16} />
            <span>{labels?.priceRange}</span>
          </h4>
          <div className="space-y-3">
            {priceOptions?.map((option) => (
              <Checkbox
                key={option?.id}
                label={<span className="text-sm">{option?.label}</span>}
                checked={filters?.priceRange?.includes(option?.id)}
                onChange={(e) => handlePriceChange(option?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Popularity */}
        <div>
          <h4 className="text-sm font-semibold font-body text-foreground mb-4 flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} />
            <span>{labels?.popularity}</span>
          </h4>
          <div className="space-y-3">
            {popularityOptions?.map((option) => (
              <Checkbox
                key={option?.id}
                label={
                  <div className="flex items-center space-x-2">
                    <Icon name={option?.icon} size={14} />
                    <span className="text-sm">{option?.label}</span>
                  </div>
                }
                checked={filters?.popularity?.includes(option?.id)}
                onChange={(e) => handlePopularityChange(option?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-border space-y-3">
        <Button
          variant="outline"
          fullWidth
          onClick={onClearFilters}
          iconName="RotateCcw"
          iconPosition="left"
        >
          {labels?.clearAll}
        </Button>
        <Button
          variant="default"
          fullWidth
          onClick={onClose}
          iconName="Check"
          iconPosition="left"
        >
          {labels?.apply}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 bg-card border-r border-border">
        {sidebarContent}
      </div>
      {/* Mobile Slide-out Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={onClose}
            />
            
            {/* Slide Panel */}
            <motion.div
              initial={{ x: currentLanguage === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: currentLanguage === 'ar' ? '100%' : '-100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`lg:hidden fixed top-0 ${currentLanguage === 'ar' ? 'right-0' : 'left-0'} w-80 h-full z-50 shadow-xl`}
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default FilterSidebar;