import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const FeaturedReviews = ({ reviews, currentLanguage }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={18}
        className={`${
          index < rating 
            ? 'text-warning fill-current' :'text-border'
        }`}
      />
    ));
  };

  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
          {currentLanguage === 'fr' ? 'Avis Exceptionnels' : 
           currentLanguage === 'ar' ? 'تقييمات استثنائية' : 'Exceptional Reviews'}
        </h2>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
          {currentLanguage === 'fr' ? 'Découvrez les expériences remarquables de nos clients les plus satisfaits' : 
           currentLanguage === 'ar'? 'اكتشف التجارب الرائعة لعملائنا الأكثر رضا' : 'Discover the remarkable experiences of our most satisfied customers'}
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {reviews?.map((review, index) => (
          <div
            key={review?.id}
            className="relative bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Featured Badge */}
            <div className="absolute -top-3 left-6">
              <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-medium font-body flex items-center space-x-1">
                <Icon name="Award" size={14} />
                <span>
                  {currentLanguage === 'fr' ? 'Exceptionnel' : 
                   currentLanguage === 'ar' ? 'استثنائي' : 'Featured'}
                </span>
              </div>
            </div>

            {/* Quote Icon */}
            <div className="absolute top-6 right-6 opacity-10">
              <Icon name="Quote" size={48} className="text-primary" />
            </div>

            {/* Header */}
            <div className="flex items-center space-x-4 mb-6 relative z-10">
              <div className="relative">
                <Image
                  src={review?.avatar}
                  alt={review?.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center border-2 border-background">
                  <Icon name="Check" size={12} className="text-success-foreground" />
                </div>
              </div>
              <div>
                <h4 className="font-heading text-lg font-semibold text-foreground">
                  {review?.name}
                </h4>
                <p className="text-sm text-muted-foreground font-body">
                  {review?.location}
                </p>
                <div className="flex items-center space-x-1 mt-1">
                  {renderStars(review?.rating)}
                </div>
              </div>
            </div>

            {/* Review Content */}
            <div className="mb-6 relative z-10">
              <p className="text-foreground font-body text-lg leading-relaxed italic">
                "{review?.comment}"
              </p>
            </div>

            {/* Highlights */}
            {review?.highlights && review?.highlights?.length > 0 && (
              <div className="mb-6 relative z-10">
                <div className="flex flex-wrap gap-2">
                  {review?.highlights?.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-xs font-medium font-body"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-border/50 relative z-10">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-success">
                  <Icon name="ThumbsUp" size={16} />
                  <span className="text-sm font-body">{review?.likes}</span>
                </div>
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Icon name="Calendar" size={16} />
                  <span className="text-sm font-body">
                    {new Date(review.date)?.toLocaleDateString(
                      currentLanguage === 'fr' ? 'fr-FR' : 
                      currentLanguage === 'ar' ? 'ar-MA' : 'en-US'
                    )}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-primary">
                <Icon name="MapPin" size={14} />
                <span className="text-xs font-caption">{review?.visitType}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedReviews;