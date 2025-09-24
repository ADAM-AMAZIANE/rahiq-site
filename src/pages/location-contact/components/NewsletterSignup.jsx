import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NewsletterSignup = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const newsletterLabels = {
    fr: {
      title: "Restez Connecté",
      subtitle: "Abonnez-vous à notre newsletter pour recevoir nos dernières nouvelles, offres spéciales et événements.",
      emailPlaceholder: "Votre adresse email",
      subscribe: "S\'abonner",
      subscribing: "Inscription...",
      success: "Merci! Vous êtes maintenant abonné à notre newsletter.",
      error: "Erreur lors de l\'inscription. Veuillez réessayer.",
      invalidEmail: "Veuillez entrer une adresse email valide.",
      benefits: "Avantages de l\'abonnement:",
      benefit1: "Offres exclusives et réductions",
      benefit2: "Nouveaux plats et boissons en avant-première",
      benefit3: "Invitations aux événements spéciaux",
      benefit4: "Conseils et recettes de nos chefs",
      privacy: "Nous respectons votre vie privée. Pas de spam, désabonnement facile."
    },
    ar: {
      title: "ابق على اتصال",
      subtitle: "اشترك في نشرتنا الإخبارية لتلقي آخر أخبارنا والعروض الخاصة والفعاليات.",
      emailPlaceholder: "عنوان بريدك الإلكتروني",
      subscribe: "اشترك",
      subscribing: "جاري الاشتراك...",
      success: "شكراً! أنت الآن مشترك في نشرتنا الإخبارية.",
      error: "خطأ في الاشتراك. يرجى المحاولة مرة أخرى.",
      invalidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
      benefits: "فوائد الاشتراك:",
      benefit1: "عروض حصرية وخصومات",
      benefit2: "أطباق ومشروبات جديدة قبل الآخرين",
      benefit3: "دعوات للفعاليات الخاصة",
      benefit4: "نصائح ووصفات من طهاتنا",
      privacy: "نحن نحترم خصوصيتك. لا رسائل مزعجة، إلغاء اشتراك سهل."
    },
    en: {
      title: "Stay Connected",
      subtitle: "Subscribe to our newsletter to receive our latest news, special offers, and events.",
      emailPlaceholder: "Your email address",
      subscribe: "Subscribe",
      subscribing: "Subscribing...",
      success: "Thank you! You\'re now subscribed to our newsletter.",
      error: "Error subscribing. Please try again.",
      invalidEmail: "Please enter a valid email address.",
      benefits: "Subscription benefits:",
      benefit1: "Exclusive offers and discounts",
      benefit2: "New dishes and drinks first",
      benefit3: "Special event invitations",
      benefit4: "Tips and recipes from our chefs",
      privacy: "We respect your privacy. No spam, easy unsubscribe."
    }
  };

  const benefits = [
    {
      icon: 'Gift',
      text: newsletterLabels?.[currentLanguage]?.benefit1
    },
    {
      icon: 'Coffee',
      text: newsletterLabels?.[currentLanguage]?.benefit2
    },
    {
      icon: 'Calendar',
      text: newsletterLabels?.[currentLanguage]?.benefit3
    },
    {
      icon: 'ChefHat',
      text: newsletterLabels?.[currentLanguage]?.benefit4
    }
  ];

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/?.test(email);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!email?.trim()) {
      setError(newsletterLabels?.[currentLanguage]?.invalidEmail);
      return;
    }

    if (!validateEmail(email)) {
      setError(newsletterLabels?.[currentLanguage]?.invalidEmail);
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitStatus('success');
      setEmail('');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailChange = (e) => {
    setEmail(e?.target?.value);
    if (error) {
      setError('');
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-border p-6 shadow-warm-lg">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Mail" size={24} className="text-primary" />
        </div>
        <h3 className="text-xl font-heading font-semibold text-card-foreground mb-2">
          {newsletterLabels?.[currentLanguage]?.title}
        </h3>
        <p className="text-muted-foreground font-body text-sm">
          {newsletterLabels?.[currentLanguage]?.subtitle}
        </p>
      </div>
      {submitStatus === 'success' && (
        <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <p className="text-success font-body font-medium text-sm">
              {newsletterLabels?.[currentLanguage]?.success}
            </p>
          </div>
        </div>
      )}
      {submitStatus === 'error' && (
        <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="AlertCircle" size={20} className="text-error" />
            <p className="text-error font-body font-medium text-sm">
              {newsletterLabels?.[currentLanguage]?.error}
            </p>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder={newsletterLabels?.[currentLanguage]?.emailPlaceholder}
              error={error}
              disabled={isSubmitting}
            />
          </div>
          <Button
            type="submit"
            variant="default"
            loading={isSubmitting}
            disabled={isSubmitting || !email?.trim()}
            iconName="Send"
            iconPosition="right"
            className="sm:w-auto"
          >
            {isSubmitting ? newsletterLabels?.[currentLanguage]?.subscribing : newsletterLabels?.[currentLanguage]?.subscribe}
          </Button>
        </div>
      </form>
      {/* Benefits */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-card-foreground font-body mb-3">
          {newsletterLabels?.[currentLanguage]?.benefits}
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {benefits?.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name={benefit?.icon} size={12} className="text-primary" />
              </div>
              <span className="text-xs text-muted-foreground font-body">
                {benefit?.text}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Privacy Notice */}
      <div className="pt-4 border-t border-border">
        <div className="flex items-start space-x-2">
          <Icon name="Shield" size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground font-caption">
            {newsletterLabels?.[currentLanguage]?.privacy}
          </p>
        </div>
      </div>
      {/* Social Media Links */}
      <div className="mt-6 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground font-body text-center mb-3">
          {currentLanguage === 'fr' ? 'Ou suivez-nous sur:' :
           currentLanguage === 'ar'? 'أو تابعونا على:' : 'Or follow us on:'}
        </p>
        <div className="flex justify-center space-x-4">
          <a
            href="https://instagram.com/caferahiq"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-muted/30 rounded-lg flex items-center justify-center hover:bg-muted/50 transition-colors duration-200"
            aria-label="Instagram"
          >
            <Icon name="Instagram" size={16} className="text-muted-foreground hover:text-primary" />
          </a>
          <a
            href="https://facebook.com/caferahiq"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-muted/30 rounded-lg flex items-center justify-center hover:bg-muted/50 transition-colors duration-200"
            aria-label="Facebook"
          >
            <Icon name="Facebook" size={16} className="text-muted-foreground hover:text-primary" />
          </a>
          <a
            href="https://twitter.com/caferahiq"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-muted/30 rounded-lg flex items-center justify-center hover:bg-muted/50 transition-colors duration-200"
            aria-label="Twitter"
          >
            <Icon name="Twitter" size={16} className="text-muted-foreground hover:text-primary" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignup;