import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ContactMap = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const mapLabels = {
    fr: {
      title: "Notre Emplacement",
      address: "123 Avenue Mohammed V, Tangier 90000, Maroc",
      directions: "Obtenir l\'itinéraire",
      nearby: "Points d\'intérêt à proximité"
    },
    ar: {
      title: "موقعنا",
      address: "123 شارع محمد الخامس، طنجة 90000، المغرب",
      directions: "احصل على الاتجاهات",
      nearby: "نقاط الاهتمام القريبة"
    },
    en: {
      title: "Our Location",
      address: "123 Avenue Mohammed V, Tangier 90000, Morocco",
      directions: "Get Directions",
      nearby: "Nearby Points of Interest"
    }
  };

  const nearbyPlaces = [
    {
      name: { fr: "Médina de Tanger", ar: "مدينة طنجة القديمة", en: "Tangier Medina" },
      distance: "0.8 km",
      icon: "MapPin"
    },
    {
      name: { fr: "Café Hafa", ar: "مقهى الهفا", en: "Café Hafa" },
      distance: "1.2 km",
      icon: "Coffee"
    },
    {
      name: { fr: "Kasbah Museum", ar: "متحف القصبة", en: "Kasbah Museum" },
      distance: "0.9 km",
      icon: "Building"
    },
    {
      name: { fr: "Grand Socco", ar: "السوق الكبير", en: "Grand Socco" },
      distance: "0.6 km",
      icon: "Store"
    }
  ];

  const handleDirections = () => {
    const address = encodeURIComponent("123 Avenue Mohammed V, Tangier, Morocco");
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-warm-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-heading font-semibold text-card-foreground mb-2">
              {mapLabels?.[currentLanguage]?.title}
            </h3>
            <p className="text-sm text-muted-foreground font-body flex items-center">
              <Icon name="MapPin" size={16} className="mr-2 text-primary" />
              {mapLabels?.[currentLanguage]?.address}
            </p>
          </div>
          <button
            onClick={handleDirections}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-body text-sm"
          >
            <Icon name="Navigation" size={16} />
            <span className="hidden sm:inline">{mapLabels?.[currentLanguage]?.directions}</span>
          </button>
        </div>
      </div>
      {/* Map Container */}
      <div className="relative">
        <div className="w-full h-80 bg-muted">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Café Rahiq Location"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=35.7595,-5.8340&z=15&output=embed"
            className="border-0"
          />
        </div>
        
        {/* Map Overlay Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <button
            onClick={handleDirections}
            className="w-10 h-10 bg-background/90 backdrop-blur-sm border border-border rounded-lg flex items-center justify-center hover:bg-background transition-colors duration-200 shadow-warm-sm"
            title={mapLabels?.[currentLanguage]?.directions}
          >
            <Icon name="Navigation" size={16} className="text-primary" />
          </button>
          <button
            onClick={() => window.open('https://www.google.com/maps/search/parking+near+123+Avenue+Mohammed+V+Tangier', '_blank')}
            className="w-10 h-10 bg-background/90 backdrop-blur-sm border border-border rounded-lg flex items-center justify-center hover:bg-background transition-colors duration-200 shadow-warm-sm"
            title="Parking"
          >
            <Icon name="Car" size={16} className="text-primary" />
          </button>
        </div>
      </div>
      {/* Nearby Places */}
      <div className="p-6">
        <h4 className="text-lg font-heading font-medium text-card-foreground mb-4">
          {mapLabels?.[currentLanguage]?.nearby}
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {nearbyPlaces?.map((place, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={place?.icon} size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-card-foreground font-body truncate">
                  {place?.name?.[currentLanguage]}
                </p>
                <p className="text-xs text-muted-foreground font-caption">
                  {place?.distance}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactMap;