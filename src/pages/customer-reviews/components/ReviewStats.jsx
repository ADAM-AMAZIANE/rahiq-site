import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ReviewStats = ({ stats, currentLanguage }) => {
  const [animatedStats, setAnimatedStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    satisfaction: 0
  });

  useEffect(() => {
    const animateCounter = (target, key, duration = 2000) => {
      const start = 0;
      const increment = target / (duration / 16);
      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setAnimatedStats(prev => ({
          ...prev,
          [key]: key === 'averageRating' ? current?.toFixed(1) : Math.floor(current)
        }));
      }, 16);
    };

    const timer = setTimeout(() => {
      animateCounter(stats?.totalReviews, 'totalReviews');
      animateCounter(stats?.averageRating, 'averageRating');
      animateCounter(stats?.satisfaction, 'satisfaction');
    }, 500);

    return () => clearTimeout(timer);
  }, [stats]);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="flex items-center space-x-1">
        {Array.from({ length: 5 }, (_, index) => {
          if (index < fullStars) {
            return (
              <Icon
                key={index}
                name="Star"
                size={20}
                className="text-warning fill-current"
              />
            );
          } else if (index === fullStars && hasHalfStar) {
            return (
              <div key={index} className="relative">
                <Icon name="Star" size={20} className="text-border" />
                <div className="absolute inset-0 overflow-hidden w-1/2">
                  <Icon name="Star" size={20} className="text-warning fill-current" />
                </div>
              </div>
            );
          } else {
            return (
              <Icon
                key={index}
                name="Star"
                size={20}
                className="text-border"
              />
            );
          }
        })}
      </div>
    );
  };

  const getStatsLabel = (key) => {
    const labels = {
      totalReviews: {
        fr: 'Avis Total',
        ar: 'إجمالي التقييمات',
        en: 'Total Reviews'
      },
      averageRating: {
        fr: 'Note Moyenne',
        ar: 'التقييم المتوسط',
        en: 'Average Rating'
      },
      satisfaction: {
        fr: 'Satisfaction',
        ar: 'الرضا',
        en: 'Satisfaction'
      }
    };
    return labels?.[key]?.[currentLanguage];
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-8">
      <div className="text-center mb-6">
        <h3 className="font-heading text-2xl font-bold text-card-foreground mb-2">
          {currentLanguage === 'fr' ? 'Nos Statistiques' : 
           currentLanguage === 'ar' ? 'إحصائياتنا' : 'Our Statistics'}
        </h3>
        <p className="text-muted-foreground font-body">
          {currentLanguage === 'fr' ? 'Ce que disent nos clients' : 
           currentLanguage === 'ar' ? 'ما يقوله عملاؤنا' : 'What our customers say'}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Reviews */}
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="MessageSquare" size={24} className="text-primary" />
          </div>
          <div className="text-3xl font-heading font-bold text-primary mb-1">
            {animatedStats?.totalReviews}+
          </div>
          <p className="text-sm text-muted-foreground font-body">
            {getStatsLabel('totalReviews')}
          </p>
        </div>

        {/* Average Rating */}
        <div className="text-center">
          <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="Star" size={24} className="text-warning" />
          </div>
          <div className="text-3xl font-heading font-bold text-warning mb-1">
            {animatedStats?.averageRating}
          </div>
          <div className="flex justify-center mb-2">
            {renderStars(parseFloat(animatedStats?.averageRating))}
          </div>
          <p className="text-sm text-muted-foreground font-body">
            {getStatsLabel('averageRating')}
          </p>
        </div>

        {/* Satisfaction */}
        <div className="text-center">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="Heart" size={24} className="text-success" />
          </div>
          <div className="text-3xl font-heading font-bold text-success mb-1">
            {animatedStats?.satisfaction}%
          </div>
          <p className="text-sm text-muted-foreground font-body">
            {getStatsLabel('satisfaction')}
          </p>
        </div>
      </div>
      {/* Rating Distribution */}
      <div className="mt-8 pt-6 border-t border-border">
        <h4 className="font-heading font-semibold text-card-foreground mb-4">
          {currentLanguage === 'fr' ? 'Répartition des Notes' : 
           currentLanguage === 'ar' ? 'توزيع التقييمات' : 'Rating Distribution'}
        </h4>
        <div className="space-y-2">
          {stats?.ratingDistribution?.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 w-16">
                <span className="text-sm font-body text-card-foreground">{item?.stars}</span>
                <Icon name="Star" size={14} className="text-warning" />
              </div>
              <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${item?.percentage}%` }}
                />
              </div>
              <span className="text-sm font-body text-muted-foreground w-12 text-right">
                {item?.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewStats;