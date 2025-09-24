import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const CategoryFilter = ({ categories, activeCategory, onCategoryChange, currentLanguage }) => {
  const categoryIcons = {
    all: 'Grid3X3',
    interior: 'Home',
    food: 'UtensilsCrossed',
    beverages: 'Coffee',
    events: 'Calendar',
    customers: 'Users'
  };

  const categoryLabels = {
    all: {
      fr: 'Tout',
      ar: 'الكل',
      en: 'All'
    },
    interior: {
      fr: 'Intérieur',
      ar: 'الداخل',
      en: 'Interior'
    },
    food: {
      fr: 'Nourriture',
      ar: 'طعام',
      en: 'Food'
    },
    beverages: {
      fr: 'Boissons',
      ar: 'مشروبات',
      en: 'Beverages'
    },
    events: {
      fr: 'Événements',
      ar: 'أحداث',
      en: 'Events'
    },
    customers: {
      fr: 'Clients',
      ar: 'عملاء',
      en: 'Customers'
    }
  };

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">
      {categories?.map((category) => (
        <motion.button
          key={category}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onCategoryChange(category)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium font-body text-sm transition-all duration-300 ${
            activeCategory === category
              ? 'bg-primary text-primary-foreground shadow-warm-md'
              : 'bg-card text-card-foreground hover:bg-muted border border-border'
          }`}
        >
          <Icon 
            name={categoryIcons?.[category]} 
            size={16} 
            className={activeCategory === category ? 'text-primary-foreground' : 'text-text-secondary'}
          />
          <span>{categoryLabels?.[category]?.[currentLanguage]}</span>
          
          {/* Active indicator */}
          {activeCategory === category && (
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-primary rounded-full -z-10"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
};

export default CategoryFilter;