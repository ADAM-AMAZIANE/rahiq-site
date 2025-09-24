import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const CategoryTabs = ({ categories, activeCategory, onCategoryChange, currentLanguage }) => {
  const getCategoryIcon = (categoryId) => {
    const iconMap = {
      beverages: 'Coffee',
      food: 'UtensilsCrossed',
      desserts: 'Cake',
      specialties: 'Star'
    };
    return iconMap?.[categoryId] || 'Coffee';
  };

  return (
    <div className="w-full mb-8">
      {/* Desktop Tabs */}
      <div className="hidden md:flex bg-card rounded-xl p-2 shadow-sm border border-border">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onCategoryChange(category?.id)}
            className={`relative flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-lg font-medium font-body transition-all duration-300 ${
              activeCategory === category?.id
                ? 'text-primary-foreground shadow-sm'
                : 'text-text-secondary hover:text-primary hover:bg-muted'
            }`}
          >
            {activeCategory === category?.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary rounded-lg"
                initial={false}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <div className="relative z-10 flex items-center space-x-2">
              <Icon name={getCategoryIcon(category?.id)} size={18} />
              <span>{category?.name?.[currentLanguage]}</span>
              <span className="text-xs opacity-75">({category?.count})</span>
            </div>
          </button>
        ))}
      </div>
      {/* Mobile Horizontal Scroll */}
      <div className="md:hidden overflow-x-auto scrollbar-hide">
        <div className="flex space-x-3 px-6 pb-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onCategoryChange(category?.id)}
              className={`flex-shrink-0 flex items-center space-x-2 px-4 py-3 rounded-lg font-medium font-body transition-all duration-300 whitespace-nowrap ${
                activeCategory === category?.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-card text-text-secondary hover:text-primary hover:bg-muted border border-border'
              }`}
            >
              <Icon name={getCategoryIcon(category?.id)} size={16} />
              <span className="text-sm">{category?.name?.[currentLanguage]}</span>
              <span className="text-xs opacity-75">({category?.count})</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;