import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReviewFilters = ({ 
  filters, 
  onFilterChange, 
  currentLanguage,
  isMobile 
}) => {
  const filterOptions = {
    rating: [
      { value: 'all', label: { fr: 'Toutes', ar: 'الكل', en: 'All' } },
      { value: '5', label: { fr: '5 étoiles', ar: '5 نجوم', en: '5 stars' } },
      { value: '4', label: { fr: '4 étoiles', ar: '4 نجوم', en: '4 stars' } },
      { value: '3', label: { fr: '3 étoiles', ar: '3 نجوم', en: '3 stars' } },
      { value: '2', label: { fr: '2 étoiles', ar: 'نجمتان', en: '2 stars' } },
      { value: '1', label: { fr: '1 étoile', ar: 'نجمة واحدة', en: '1 star' } }
    ],
    visitType: [
      { value: 'all', label: { fr: 'Tous types', ar: 'جميع الأنواع', en: 'All types' } },
      { value: 'dine-in', label: { fr: 'Sur place', ar: 'في المكان', en: 'Dine-in' } },
      { value: 'takeaway', label: { fr: 'À emporter', ar: 'للخارج', en: 'Takeaway' } },
      { value: 'delivery', label: { fr: 'Livraison', ar: 'توصيل', en: 'Delivery' } }
    ],
    sortBy: [
      { value: 'newest', label: { fr: 'Plus récents', ar: 'الأحدث', en: 'Newest' } },
      { value: 'oldest', label: { fr: 'Plus anciens', ar: 'الأقدم', en: 'Oldest' } },
      { value: 'highest', label: { fr: 'Note élevée', ar: 'أعلى تقييم', en: 'Highest rated' } },
      { value: 'lowest', label: { fr: 'Note faible', ar: 'أقل تقييم', en: 'Lowest rated' } }
    ]
  };

  const getFilterTitle = (filterType) => {
    const titles = {
      rating: { fr: 'Note', ar: 'التقييم', en: 'Rating' },
      visitType: { fr: 'Type de visite', ar: 'نوع الزيارة', en: 'Visit Type' },
      sortBy: { fr: 'Trier par', ar: 'ترتيب حسب', en: 'Sort by' }
    };
    return titles?.[filterType]?.[currentLanguage];
  };

  if (isMobile) {
    return (
      <div className="bg-card border border-border rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-card-foreground">
            {currentLanguage === 'fr' ? 'Filtres' : 
             currentLanguage === 'ar' ? 'المرشحات' : 'Filters'}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            iconName="RotateCcw"
            onClick={() => onFilterChange('reset')}
          >
            {currentLanguage === 'fr' ? 'Reset' : 
             currentLanguage === 'ar' ? 'إعادة تعيين' : 'Reset'}
          </Button>
        </div>
        <div className="space-y-4">
          {Object.entries(filterOptions)?.map(([filterType, options]) => (
            <div key={filterType}>
              <label className="block text-sm font-medium text-card-foreground mb-2 font-body">
                {getFilterTitle(filterType)}
              </label>
              <select
                value={filters?.[filterType]}
                onChange={(e) => onFilterChange(filterType, e?.target?.value)}
                className="w-full px-3 py-2 bg-input border border-border rounded-lg text-card-foreground font-body focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {options?.map((option) => (
                  <option key={option?.value} value={option?.value}>
                    {option?.label?.[currentLanguage]}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-xl font-semibold text-card-foreground">
          {currentLanguage === 'fr' ? 'Filtrer les avis' : 
           currentLanguage === 'ar' ? 'تصفية التقييمات' : 'Filter Reviews'}
        </h3>
        <Button
          variant="outline"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={() => onFilterChange('reset')}
        >
          {currentLanguage === 'fr' ? 'Réinitialiser' : 
           currentLanguage === 'ar' ? 'إعادة تعيين' : 'Reset'}
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(filterOptions)?.map(([filterType, options]) => (
          <div key={filterType}>
            <label className="block text-sm font-medium text-card-foreground mb-3 font-body">
              {getFilterTitle(filterType)}
            </label>
            <div className="space-y-2">
              {options?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => onFilterChange(filterType, option?.value)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-all duration-200 ${
                    filters?.[filterType] === option?.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option?.label?.[currentLanguage]}</span>
                    {filters?.[filterType] === option?.value && (
                      <Icon name="Check" size={16} />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewFilters;