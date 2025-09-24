import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ReviewSubmission = ({ currentLanguage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    visitType: '',
    comment: '',
    photos: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const visitTypes = [
    { value: 'dine-in', label: { fr: 'Sur place', ar: 'في المكان', en: 'Dine-in' } },
    { value: 'takeaway', label: { fr: 'À emporter', ar: 'للخارج', en: 'Takeaway' } },
    { value: 'delivery', label: { fr: 'Livraison', ar: 'توصيل', en: 'Delivery' } }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRatingClick = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handlePhotoUpload = (event) => {
    const files = Array.from(event?.target?.files);
    const photoUrls = files?.map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      photos: [...prev?.photos, ...photoUrls]?.slice(0, 3) // Max 3 photos
    }));
  };

  const removePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      photos: prev?.photos?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset form after success
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        name: '',
        email: '',
        rating: 0,
        visitType: '',
        comment: '',
        photos: []
      });
    }, 3000);
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <button
        key={index}
        type="button"
        onClick={() => handleRatingClick(index + 1)}
        className={`transition-all duration-200 hover:scale-110 ${
          index < formData?.rating 
            ? 'text-warning' :'text-border hover:text-warning/50'
        }`}
      >
        <Icon
          name="Star"
          size={32}
          className={index < formData?.rating ? 'fill-current' : ''}
        />
      </button>
    ));
  };

  const getLabel = (key) => {
    const labels = {
      title: { fr: 'Partagez votre expérience', ar: 'شارك تجربتك', en: 'Share your experience' },
      subtitle: { fr: 'Votre avis nous aide à nous améliorer', ar: 'رأيك يساعدنا على التحسن', en: 'Your feedback helps us improve' },
      name: { fr: 'Nom complet', ar: 'الاسم الكامل', en: 'Full name' },
      email: { fr: 'Adresse email', ar: 'عنوان البريد الإلكتروني', en: 'Email address' },
      rating: { fr: 'Votre note', ar: 'تقييمك', en: 'Your rating' },
      visitType: { fr: 'Type de visite', ar: 'نوع الزيارة', en: 'Visit type' },
      comment: { fr: 'Votre commentaire', ar: 'تعليقك', en: 'Your comment' },
      photos: { fr: 'Photos (optionnel)', ar: 'الصور (اختياري)', en: 'Photos (optional)' },
      submit: { fr: 'Publier l\'avis', ar: 'نشر التقييم', en: 'Submit review' },
      success: { fr: 'Merci pour votre avis !', ar: 'شكرا لك على تقييمك!', en: 'Thank you for your review!' }
    };
    return labels?.[key]?.[currentLanguage];
  };

  if (showSuccess) {
    return (
      <div className="bg-card border border-border rounded-2xl p-8 text-center animate-scale-in">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="CheckCircle" size={32} className="text-success" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-card-foreground mb-2">
          {getLabel('success')}
        </h3>
        <p className="text-muted-foreground font-body">
          {currentLanguage === 'fr' ? 'Votre avis a été publié avec succès.' : 
           currentLanguage === 'ar'? 'تم نشر تقييمك بنجاح.' : 'Your review has been published successfully.'}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-8">
      <div className="text-center mb-8">
        <h2 className="font-heading text-3xl font-bold text-card-foreground mb-4">
          {getLabel('title')}
        </h2>
        <p className="text-muted-foreground font-body">
          {getLabel('subtitle')}
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name and Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label={getLabel('name')}
            type="text"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            required
            placeholder={currentLanguage === 'fr' ? 'Entrez votre nom' : 
                        currentLanguage === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
          />
          <Input
            label={getLabel('email')}
            type="email"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            required
            placeholder={currentLanguage === 'fr' ? 'votre@email.com' : 
                        currentLanguage === 'ar' ? 'your@email.com' : 'your@email.com'}
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-3 font-body">
            {getLabel('rating')} *
          </label>
          <div className="flex items-center space-x-2">
            {renderStars()}
            {formData?.rating > 0 && (
              <span className="ml-4 text-sm text-muted-foreground font-body">
                {formData?.rating}/5
              </span>
            )}
          </div>
        </div>

        {/* Visit Type */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-3 font-body">
            {getLabel('visitType')} *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {visitTypes?.map((type) => (
              <button
                key={type?.value}
                type="button"
                onClick={() => handleInputChange('visitType', type?.value)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  formData?.visitType === type?.value
                    ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 text-muted-foreground hover:text-card-foreground'
                }`}
              >
                <div className="text-center">
                  <Icon 
                    name={type?.value === 'dine-in' ? 'Coffee' : type?.value === 'takeaway' ? 'ShoppingBag' : 'Truck'} 
                    size={24} 
                    className="mx-auto mb-2" 
                  />
                  <span className="text-sm font-medium font-body">
                    {type?.label?.[currentLanguage]}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-3 font-body">
            {getLabel('comment')} *
          </label>
          <textarea
            value={formData?.comment}
            onChange={(e) => handleInputChange('comment', e?.target?.value)}
            required
            rows={4}
            className="w-full px-4 py-3 bg-input border border-border rounded-lg text-card-foreground font-body placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            placeholder={currentLanguage === 'fr' ? 'Partagez votre expérience...' : 
                        currentLanguage === 'ar' ? 'شارك تجربتك...' : 'Share your experience...'}
          />
        </div>

        {/* Photos */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-3 font-body">
            {getLabel('photos')}
          </label>
          <div className="space-y-4">
            {/* Upload Button */}
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={formData?.photos?.length >= 3}
              />
              <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${
                formData?.photos?.length >= 3
                  ? 'border-border bg-muted cursor-not-allowed' :'border-primary/50 hover:border-primary bg-primary/5 cursor-pointer'
              }`}>
                <Icon name="Camera" size={32} className="mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground font-body">
                  {currentLanguage === 'fr' ? 'Cliquez pour ajouter des photos (max 3)' : 
                   currentLanguage === 'ar' ? 'انقر لإضافة الصور (الحد الأقصى 3)' : 
                   'Click to add photos (max 3)'}
                </p>
              </div>
            </div>

            {/* Photo Preview */}
            {formData?.photos?.length > 0 && (
              <div className="flex space-x-3">
                {formData?.photos?.map((photo, index) => (
                  <div key={index} className="relative">
                    <img
                      src={photo}
                      alt={`Upload ${index + 1}`}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:bg-destructive/80 transition-colors"
                    >
                      <Icon name="X" size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isSubmitting}
            iconName="Send"
            iconPosition="right"
            disabled={!formData?.name || !formData?.email || !formData?.rating || !formData?.visitType || !formData?.comment}
          >
            {getLabel('submit')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ReviewSubmission;