import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ContactInfo = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const contactLabels = {
    fr: {
      title: "Informations de Contact",
      phone: "Téléphone",
      email: "Email",
      address: "Adresse",
      hours: "Heures d\'ouverture",
      social: "Réseaux Sociaux",
      emergency: "Urgence",
      reservation: "Réservations"
    },
    ar: {
      title: "معلومات الاتصال",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      address: "العنوان",
      hours: "ساعات العمل",
      social: "وسائل التواصل الاجتماعي",
      emergency: "الطوارئ",
      reservation: "الحجوزات"
    },
    en: {
      title: "Contact Information",
      phone: "Phone",
      email: "Email",
      address: "Address",
      hours: "Opening Hours",
      social: "Social Media",
      emergency: "Emergency",
      reservation: "Reservations"
    }
  };

  const contactInfo = [
    {
      type: 'phone',
      icon: 'Phone',
      label: contactLabels?.[currentLanguage]?.phone,
      value: '+212 539 123 456',
      action: 'tel:+212539123456',
      description: contactLabels?.[currentLanguage]?.reservation
    },
    {
      type: 'phone',
      icon: 'Smartphone',
      label: 'WhatsApp',
      value: '+212 661 234 567',
      action: 'https://wa.me/212661234567',
      description: 'Messages & Réservations'
    },
    {
      type: 'email',
      icon: 'Mail',
      label: contactLabels?.[currentLanguage]?.email,
      value: 'contact@caferahiq.ma',
      action: 'mailto:contact@caferahiq.ma',
      description: 'Informations générales'
    },
    {
      type: 'email',
      icon: 'Users',
      label: 'Événements',
      value: 'events@caferahiq.ma',
      action: 'mailto:events@caferahiq.ma',
      description: 'Événements privés'
    }
  ];

  const socialMedia = [
    {
      name: 'Instagram',
      icon: 'Instagram',
      handle: '@caferahiq',
      url: 'https://instagram.com/caferahiq',
      color: 'text-pink-600'
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      handle: 'Café Rahiq Tangier',
      url: 'https://facebook.com/caferahiq',
      color: 'text-blue-600'
    },
    {
      name: 'Twitter',
      icon: 'Twitter',
      handle: '@caferahiq',
      url: 'https://twitter.com/caferahiq',
      color: 'text-sky-500'
    },
    {
      name: 'TikTok',
      icon: 'Music',
      handle: '@caferahiq',
      url: 'https://tiktok.com/@caferahiq',
      color: 'text-gray-800'
    }
  ];

  const handleContactClick = (action) => {
    if (action?.startsWith('http')) {
      window.open(action, '_blank');
    } else {
      window.location.href = action;
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Contact Info */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-warm-lg">
        <h3 className="text-xl font-heading font-semibold text-card-foreground mb-6">
          {contactLabels?.[currentLanguage]?.title}
        </h3>
        
        <div className="space-y-4">
          {contactInfo?.map((contact, index) => (
            <div
              key={index}
              onClick={() => handleContactClick(contact?.action)}
              className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                <Icon name={contact?.icon} size={20} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium text-muted-foreground font-body">
                    {contact?.label}
                  </p>
                  <Icon name="ExternalLink" size={12} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <p className="text-base font-medium text-card-foreground font-body">
                  {contact?.value}
                </p>
                <p className="text-xs text-muted-foreground font-caption">
                  {contact?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Address */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-warm-lg">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="MapPin" size={18} className="text-primary" />
          </div>
          <h4 className="text-lg font-heading font-medium text-card-foreground">
            {contactLabels?.[currentLanguage]?.address}
          </h4>
        </div>
        <div className="pl-13">
          <p className="text-base text-card-foreground font-body mb-2">
            123 Avenue Mohammed V
          </p>
          <p className="text-base text-card-foreground font-body mb-2">
            Tangier 90000, Maroc
          </p>
          <p className="text-sm text-muted-foreground font-caption">
            {currentLanguage === 'fr' ? 'Près de la Médina et du Grand Socco' :
             currentLanguage === 'ar'? 'بالقرب من المدينة القديمة والسوق الكبير' : 'Near Medina and Grand Socco'}
          </p>
        </div>
      </div>
      {/* Social Media */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-warm-lg">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Share2" size={18} className="text-primary" />
          </div>
          <h4 className="text-lg font-heading font-medium text-card-foreground">
            {contactLabels?.[currentLanguage]?.social}
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {socialMedia?.map((social, index) => (
            <a
              key={index}
              href={social?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200 group"
            >
              <div className="w-8 h-8 bg-background rounded-lg flex items-center justify-center">
                <Icon name={social?.icon} size={16} className={social?.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-card-foreground font-body">
                  {social?.name}
                </p>
                <p className="text-xs text-muted-foreground font-caption truncate">
                  {social?.handle}
                </p>
              </div>
              <Icon name="ExternalLink" size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;