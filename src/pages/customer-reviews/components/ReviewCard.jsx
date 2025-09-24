import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ReviewCard = ({ review, currentLanguage }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (currentLanguage === 'fr') {
      return date?.toLocaleDateString('fr-FR', { 
        day: '2-digit', 
        month: 'long', 
        year: 'numeric' 
      });
    } else if (currentLanguage === 'ar') {
      return date?.toLocaleDateString('ar-MA', { 
        day: '2-digit', 
        month: 'long', 
        year: 'numeric' 
      });
    } else {
      return date?.toLocaleDateString('en-US', { 
        day: '2-digit', 
        month: 'long', 
        year: 'numeric' 
      });
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={`${
          index < rating 
            ? 'text-warning fill-current' :'text-border'
        }`}
      />
    ));
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={review?.avatar}
              alt={review?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            {review?.isVerified && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} className="text-success-foreground" />
              </div>
            )}
          </div>
          <div>
            <h4 className="font-heading font-semibold text-card-foreground">
              {review?.name}
            </h4>
            <p className="text-sm text-muted-foreground font-body">
              {review?.location}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-1 mb-1">
            {renderStars(review?.rating)}
          </div>
          <p className="text-xs text-muted-foreground font-caption">
            {formatDate(review?.date)}
          </p>
        </div>
      </div>
      {/* Review Content */}
      <div className="mb-4">
        <p className="text-card-foreground font-body leading-relaxed">
          {review?.comment}
        </p>
      </div>
      {/* Review Images */}
      {review?.images && review?.images?.length > 0 && (
        <div className="flex space-x-2 mb-4 overflow-x-auto">
          {review?.images?.map((image, index) => (
            <div key={index} className="flex-shrink-0">
              <Image
                src={image}
                alt={`Review image ${index + 1}`}
                className="w-20 h-20 rounded-lg object-cover cursor-pointer hover:opacity-80 transition-opacity duration-200"
              />
            </div>
          ))}
        </div>
      )}
      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors duration-200">
            <Icon name="ThumbsUp" size={16} />
            <span className="text-sm font-body">{review?.likes}</span>
          </button>
          <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors duration-200">
            <Icon name="MessageCircle" size={16} />
            <span className="text-sm font-body">
              {currentLanguage === 'fr' ? 'Répondre' : 
               currentLanguage === 'ar' ? 'رد' : 'Reply'}
            </span>
          </button>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="MapPin" size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground font-caption">
            {review?.visitType}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;