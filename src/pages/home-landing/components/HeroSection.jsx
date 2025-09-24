import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const heroContent = {
    fr: {
      title: "Bienvenue chez Café Rahiq",
      subtitle: "L\'essence authentique du café marocain",
      description: "Découvrez une expérience café unique au cœur de Tanger, où tradition et modernité se rencontrent dans chaque tasse.",
      reserveButton: "Réserver une table",
      exploreButton: "Explorer le menu"
    },
    ar: {
      title: "أهلاً بكم في مقهى رحيق",
      subtitle: "جوهر القهوة المغربية الأصيلة",
      description: "اكتشفوا تجربة قهوة فريدة في قلب طنجة، حيث يلتقي التقليد والحداثة في كل كوب.",
      reserveButton: "احجز طاولة",
      exploreButton: "استكشف القائمة"
    },
    en: {
      title: "Welcome to Café Rahiq",
      subtitle: "The authentic essence of Moroccan coffee",
      description: "Discover a unique coffee experience in the heart of Tangier, where tradition meets modernity in every cup.",
      reserveButton: "Reserve a table",
      exploreButton: "Explore menu"
    }
  };

  const content = heroContent?.[currentLanguage];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2047&q=80"
          alt="Café Rahiq Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40" />
      </div>
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-32 right-16 w-16 h-16 bg-accent/30 rounded-full blur-lg"
        animate={{
          y: [0, 15, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="flex justify-center mb-8"
          >
            <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-warm-lg">
              <svg 
                viewBox="0 0 24 24" 
                className="w-12 h-12 text-primary-foreground" 
                fill="currentColor"
              >
                <path d="M18.5 2h-13C4.67 2 4 2.67 4 3.5v17c0 .83.67 1.5 1.5 1.5h13c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5zM18 20H6V4h12v16zM8 6h8v2H8V6zm0 3h8v2H8V9zm0 3h5v2H8v-2z"/>
              </svg>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-primary mb-4 leading-tight"
          >
            {content?.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-body text-xl md:text-2xl lg:text-3xl text-accent font-medium mb-6"
          >
            {content?.subtitle}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="font-body text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            {content?.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button
              variant="default"
              size="lg"
              iconName="Calendar"
              iconPosition="left"
              className="text-lg px-8 py-4 shadow-warm-lg hover:shadow-warm-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => window.open('tel:+212-xxx-xxx-xxx', '_self')}
            >
              {content?.reserveButton}
            </Button>
            
            <Link to="/interactive-menu">
              <Button
                variant="outline"
                size="lg"
                iconName="Menu"
                iconPosition="left"
                className="text-lg px-8 py-4 border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105"
              >
                {content?.exploreButton}
              </Button>
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center space-y-2 text-text-secondary"
            >
              <span className="font-caption text-sm">
                {currentLanguage === 'fr' ? 'Découvrir' : 
                 currentLanguage === 'ar' ? 'اكتشف' : 'Discover'}
              </span>
              <Icon name="ChevronDown" size={24} className="text-primary" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-primary rounded-full" />
        <div className="absolute top-3/4 right-1/4 w-24 h-24 border border-accent rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-16 h-16 border border-primary rounded-full" />
      </div>
    </section>
  );
};

export default HeroSection;