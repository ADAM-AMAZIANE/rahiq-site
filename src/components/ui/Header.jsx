import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { path: '/home-landing', label: { fr: 'Accueil', ar: 'الرئيسية', en: 'Home' }, icon: 'Home' },
    { path: '/interactive-menu', label: { fr: 'Menu', ar: 'القائمة', en: 'Menu' }, icon: 'Menu' },
    { path: '/photo-gallery', label: { fr: 'Galerie', ar: 'المعرض', en: 'Gallery' }, icon: 'Image' },
    { path: '/about-us-story', label: { fr: 'Notre Histoire', ar: 'قصتنا', en: 'Our Story' }, icon: 'Heart' },
    { path: '/customer-reviews', label: { fr: 'Avis', ar: 'التقييمات', en: 'Reviews' }, icon: 'Star' },
    { path: '/location-contact', label: { fr: 'Contact', ar: 'اتصل بنا', en: 'Contact' }, icon: 'MapPin' }
  ];

  const languages = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'ar', label: 'العربية', flag: '🇲🇦' },
    { code: 'en', label: 'English', flag: '🇺🇸' }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
    
    if (savedLanguage === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = savedLanguage;
    }
  }, []);

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('cafe-language', languageCode);
    
    if (languageCode === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = languageCode;
    }
    
    setIsLanguageDropdownOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  const currentLang = languages?.find(lang => lang?.code === currentLanguage);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/home-landing" 
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200"
            onClick={closeMenu}
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg 
                viewBox="0 0 24 24" 
                className="w-6 h-6 text-primary-foreground" 
                fill="currentColor"
              >
                <path d="M18.5 2h-13C4.67 2 4 2.67 4 3.5v17c0 .83.67 1.5 1.5 1.5h13c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5zM18 20H6V4h12v16zM8 6h8v2H8V6zm0 3h8v2H8V9zm0 3h5v2H8v-2z"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading font-bold text-xl text-primary">Café Rahiq</h1>
              <p className="text-xs text-text-secondary font-caption">
                {currentLanguage === 'fr' ? 'Saveurs Authentiques' : 
                 currentLanguage === 'ar' ? 'نكهات أصيلة' : 'Authentic Flavors'}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`relative px-3 py-2 text-sm font-medium font-body transition-all duration-200 hover:text-primary group ${
                  isActiveRoute(item?.path) 
                    ? 'text-primary' :'text-text-secondary hover:text-primary'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label?.[currentLanguage]}</span>
                </span>
                {isActiveRoute(item?.path) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-text-secondary hover:text-primary transition-colors duration-200 rounded-lg hover:bg-muted"
              >
                <span className="text-base">{currentLang?.flag}</span>
                <span className="hidden sm:inline font-body">{currentLang?.label}</span>
                <Icon name="ChevronDown" size={16} className={`transition-transform duration-200 ${isLanguageDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLanguageDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-warm-lg z-50 animate-scale-in">
                  <div className="py-2">
                    {languages?.map((language) => (
                      <button
                        key={language?.code}
                        onClick={() => handleLanguageChange(language?.code)}
                        className={`w-full flex items-center space-x-3 px-4 py-2 text-sm font-body hover:bg-muted transition-colors duration-200 ${
                          currentLanguage === language?.code ? 'text-primary bg-muted' : 'text-popover-foreground'
                        }`}
                      >
                        <span className="text-base">{language?.flag}</span>
                        <span>{language?.label}</span>
                        {currentLanguage === language?.code && (
                          <Icon name="Check" size={16} className="ml-auto text-primary" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Reservation CTA */}
            <Button 
              variant="default" 
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              className="hidden sm:flex"
              onClick={() => window.open('tel:+212-xxx-xxx-xxx', '_self')}
            >
              {currentLanguage === 'fr' ? 'Réserver' : 
               currentLanguage === 'ar' ? 'احجز' : 'Reserve'}
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-text-secondary hover:text-primary transition-colors duration-200 rounded-lg hover:bg-muted"
              aria-label="Toggle menu"
            >
              <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-background/95 backdrop-blur-sm z-40 animate-fade-in">
          <div className="px-6 py-6 space-y-4">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={closeMenu}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium font-body transition-all duration-200 ${
                  isActiveRoute(item?.path)
                    ? 'text-primary bg-muted' :'text-text-secondary hover:text-primary hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.label?.[currentLanguage]}</span>
                {isActiveRoute(item?.path) && (
                  <Icon name="ChevronRight" size={16} className="ml-auto text-primary" />
                )}
              </Link>
            ))}
            
            {/* Mobile Reservation Button */}
            <div className="pt-4 border-t border-border">
              <Button 
                variant="default" 
                size="default"
                iconName="Calendar"
                iconPosition="left"
                fullWidth
                onClick={() => {
                  window.open('tel:+212-xxx-xxx-xxx', '_self');
                  closeMenu();
                }}
              >
                {currentLanguage === 'fr' ? 'Réserver une table' : 
                 currentLanguage === 'ar' ? 'احجز طاولة' : 'Reserve a table'}
              </Button>
            </div>

            {/* Social Media Links */}
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-medium text-text-secondary mb-3 font-body">
                {currentLanguage === 'fr' ? 'Suivez-nous' : 
                 currentLanguage === 'ar' ? 'تابعونا' : 'Follow us'}
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com/caferahiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-secondary hover:text-primary transition-colors duration-200 rounded-lg hover:bg-muted"
                  aria-label="Instagram"
                >
                  <Icon name="Instagram" size={20} />
                </a>
                <a
                  href="https://facebook.com/caferahiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-secondary hover:text-primary transition-colors duration-200 rounded-lg hover:bg-muted"
                  aria-label="Facebook"
                >
                  <Icon name="Facebook" size={20} />
                </a>
                <a
                  href="https://twitter.com/caferahiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-secondary hover:text-primary transition-colors duration-200 rounded-lg hover:bg-muted"
                  aria-label="Twitter"
                >
                  <Icon name="Twitter" size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Click outside to close dropdowns */}
      {(isLanguageDropdownOpen || isMenuOpen) && (
        <div 
          className="fixed inset-0 z-30" 
          onClick={() => {
            setIsLanguageDropdownOpen(false);
            setIsMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;