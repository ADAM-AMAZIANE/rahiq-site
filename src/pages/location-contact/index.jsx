import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ContactMap from './components/ContactMap';
import ContactInfo from './components/ContactInfo';
import OperatingHours from './components/OperatingHours';
import ContactForm from './components/ContactForm';
import NewsletterSignup from './components/NewsletterSignup';
import Icon from '../../components/AppIcon';

const LocationContact = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const pageLabels = {
    fr: {
      title: "Contact & Localisation - Café Rahiq",
      heading: "Contactez-Nous",
      subtitle: "Nous sommes là pour vous aider et répondre à toutes vos questions",
      breadcrumb: "Contact",
      quickActions: "Actions Rapides",
      callNow: "Appeler Maintenant",
      whatsapp: "WhatsApp",
      directions: "Itinéraire",
      visitUs: "Visitez-Nous"
    },
    ar: {
      title: "الاتصال والموقع - مقهى رحيق",
      heading: "اتصل بنا",
      subtitle: "نحن هنا لمساعدتك والإجابة على جميع أسئلتك",
      breadcrumb: "اتصل بنا",
      quickActions: "إجراءات سريعة",
      callNow: "اتصل الآن",
      whatsapp: "واتساب",
      directions: "الاتجاهات",
      visitUs: "زورونا"
    },
    en: {
      title: "Contact & Location - Café Rahiq",
      heading: "Contact Us",
      subtitle: "We\'re here to help and answer all your questions",
      breadcrumb: "Contact",
      quickActions: "Quick Actions",
      callNow: "Call Now",
      whatsapp: "WhatsApp",
      directions: "Directions",
      visitUs: "Visit Us"
    }
  };

  const quickActions = [
    {
      icon: 'Phone',
      label: pageLabels?.[currentLanguage]?.callNow,
      action: 'tel:+212539123456',
      color: 'bg-blue-500/10 text-blue-600 hover:bg-blue-500/20'
    },
    {
      icon: 'MessageCircle',
      label: pageLabels?.[currentLanguage]?.whatsapp,
      action: 'https://wa.me/212661234567',
      color: 'bg-green-500/10 text-green-600 hover:bg-green-500/20'
    },
    {
      icon: 'Navigation',
      label: pageLabels?.[currentLanguage]?.directions,
      action: 'https://www.google.com/maps/dir/?api=1&destination=35.7595,-5.8340',
      color: 'bg-purple-500/10 text-purple-600 hover:bg-purple-500/20'
    }
  ];

  const handleQuickAction = (action) => {
    if (action?.startsWith('http')) {
      window.open(action, '_blank');
    } else {
      window.location.href = action;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{pageLabels?.[currentLanguage]?.title}</title>
        <meta name="description" content={pageLabels?.[currentLanguage]?.subtitle} />
        <meta property="og:title" content={pageLabels?.[currentLanguage]?.title} />
        <meta property="og:description" content={pageLabels?.[currentLanguage]?.subtitle} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/location-contact" />
      </Helmet>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3')] bg-cover bg-center opacity-5" />
          <div className="relative max-w-7xl mx-auto px-6">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm font-body mb-8">
              <span className="text-muted-foreground">Café Rahiq</span>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
              <span className="text-primary font-medium">{pageLabels?.[currentLanguage]?.breadcrumb}</span>
            </nav>

            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                {pageLabels?.[currentLanguage]?.heading}
              </h1>
              <p className="text-lg text-muted-foreground font-body mb-8">
                {pageLabels?.[currentLanguage]?.subtitle}
              </p>

              {/* Quick Actions */}
              <div className="flex flex-wrap justify-center gap-4">
                {quickActions?.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action?.action)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-200 font-body font-medium ${action?.color}`}
                  >
                    <Icon name={action?.icon} size={18} />
                    <span>{action?.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            {/* Map Section */}
            <div className="mb-16">
              <ContactMap />
            </div>

            {/* Contact Information Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {/* Contact Info - Takes 1 column */}
              <div className="lg:col-span-1">
                <ContactInfo />
              </div>

              {/* Operating Hours - Takes 1 column */}
              <div className="lg:col-span-1">
                <OperatingHours />
              </div>

              {/* Newsletter Signup - Takes 1 column */}
              <div className="lg:col-span-1">
                <NewsletterSignup />
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="max-w-4xl mx-auto">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* Visit Us Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                {pageLabels?.[currentLanguage]?.visitUs}
              </h2>
              <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
                {currentLanguage === 'fr' ?'Découvrez l\'atmosphère chaleureuse de Café Rahiq au cœur de Tanger. Nous vous attendons pour une expérience café inoubliable.'
                  : currentLanguage === 'ar' ?'اكتشف الأجواء الدافئة لمقهى رحيق في قلب طنجة. نحن في انتظاركم لتجربة قهوة لا تُنسى.' :'Discover the warm atmosphere of Café Rahiq in the heart of Tangier. We await you for an unforgettable coffee experience.'}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-card rounded-xl border border-border shadow-warm-sm">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Wifi" size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-card-foreground mb-2">
                  {currentLanguage === 'fr' ? 'WiFi Gratuit' :
                   currentLanguage === 'ar' ? 'واي فاي مجاني' : 'Free WiFi'}
                </h3>
                <p className="text-sm text-muted-foreground font-body">
                  {currentLanguage === 'fr' ? 'Internet haut débit pour travailler ou se détendre' :
                   currentLanguage === 'ar' ? 'إنترنت عالي السرعة للعمل أو الاسترخاء' : 'High-speed internet for work or relaxation'}
                </p>
              </div>

              <div className="text-center p-6 bg-card rounded-xl border border-border shadow-warm-sm">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Car" size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-card-foreground mb-2">
                  {currentLanguage === 'fr' ? 'Parking Disponible' :
                   currentLanguage === 'ar' ? 'موقف سيارات متاح' : 'Parking Available'}
                </h3>
                <p className="text-sm text-muted-foreground font-body">
                  {currentLanguage === 'fr' ? 'Places de parking à proximité pour votre confort' :
                   currentLanguage === 'ar' ? 'أماكن وقوف السيارات القريبة لراحتكم' : 'Nearby parking spaces for your convenience'}
                </p>
              </div>

              <div className="text-center p-6 bg-card rounded-xl border border-border shadow-warm-sm">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Accessibility" size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-card-foreground mb-2">
                  {currentLanguage === 'fr' ? 'Accessible' :
                   currentLanguage === 'ar' ? 'يمكن الوصول إليه' : 'Accessible'}
                </h3>
                <p className="text-sm text-muted-foreground font-body">
                  {currentLanguage === 'fr' ? 'Accès facile pour tous nos clients' :
                   currentLanguage === 'ar' ? 'وصول سهل لجميع عملائنا' : 'Easy access for all our customers'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-primary-foreground" fill="currentColor">
                  <path d="M18.5 2h-13C4.67 2 4 2.67 4 3.5v17c0 .83.67 1.5 1.5 1.5h13c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5zM18 20H6V4h12v16zM8 6h8v2H8V6zm0 3h8v2H8V9zm0 3h5v2H8v-2z"/>
                </svg>
              </div>
              <span className="font-heading font-semibold text-card-foreground">Café Rahiq</span>
            </div>
            <p className="text-sm text-muted-foreground font-body">
              © {new Date()?.getFullYear()} Café Rahiq. {currentLanguage === 'fr' ? 'Tous droits réservés.' :
                                                        currentLanguage === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LocationContact;