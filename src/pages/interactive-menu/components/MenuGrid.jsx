import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MenuItemCard from './MenuItemCard';

const MenuGrid = ({ 
  items, 
  loading, 
  currentLanguage, 
  onFavoriteToggle, 
  onShare 
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[...Array(6)]?.map((_, index) => (
          <div key={index} className="bg-card rounded-xl border border-border overflow-hidden animate-pulse">
            <div className="h-48 bg-muted" />
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="space-y-2 flex-1">
                  <div className="h-5 bg-muted rounded w-3/4" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
                <div className="h-6 bg-muted rounded w-16" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-muted rounded w-full" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </div>
              <div className="flex justify-between items-center">
                <div className="h-4 bg-muted rounded w-20" />
                <div className="h-4 bg-muted rounded w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (items?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-text-secondary"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 3h18l-1.68 12.6a2 2 0 0 1-2 1.4H6.68a2 2 0 0 1-2-1.4L3 3Z" />
            <path d="M9 9v6" />
            <path d="M15 9v6" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold font-heading text-foreground mb-2">
          {currentLanguage === 'fr' ? 'Aucun élément trouvé' : 
           currentLanguage === 'ar' ? 'لم يتم العثور على عناصر' : 'No items found'}
        </h3>
        <p className="text-text-secondary font-body max-w-md">
          {currentLanguage === 'fr' ? 'Essayez de modifier vos filtres ou votre terme de recherche pour voir plus d\'options.' : 
           currentLanguage === 'ar' ? 'حاول تعديل المرشحات أو مصطلح البحث لرؤية المزيد من الخيارات.' : 'Try adjusting your filters or search term to see more options.'}
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
    >
      <AnimatePresence mode="popLayout">
        {items?.map((item) => (
          <motion.div
            key={item?.id}
            variants={itemVariants}
            layout
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <MenuItemCard
              item={item}
              currentLanguage={currentLanguage}
              onFavoriteToggle={onFavoriteToggle}
              onShare={onShare}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default MenuGrid;