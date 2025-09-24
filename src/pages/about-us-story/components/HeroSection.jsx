import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const content = {
    fr: {
      title: "Notre Histoire",
      subtitle: "L\'âme de Tangier dans chaque tasse",
      description: "Depuis 2018, Café Rahiq incarne l'esprit authentique de Tangier, mêlant traditions marocaines et modernité dans un cadre chaleureux et accueillant."
    },
    ar: {
      title: "قصتنا",
      subtitle: "روح طنجة في كل كوب",
      description: "منذ عام 2018، يجسد مقهى رحيق الروح الأصيلة لطنجة، مزج التقاليد المغربية والحداثة في إطار دافئ ومرحب."
    },
    en: {
      title: "Our Story",
      subtitle: "The soul of Tangier in every cup",
      description: "Since 2018, Café Rahiq embodies the authentic spirit of Tangier, blending Moroccan traditions with modernity in a warm and welcoming setting."
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted to-secondary/20">
      {/* Background Image with Parallax Effect */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2047&q=80"
            alt="Café Rahiq Interior"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent" />
        </div>
      </motion.div>
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary mb-6">
            {content?.[currentLanguage]?.title}
          </h1>
          
          <motion.p 
            className="font-body text-xl md:text-2xl text-accent mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {content?.[currentLanguage]?.subtitle}
          </motion.p>
          
          <motion.p 
            className="font-body text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {content?.[currentLanguage]?.description}
          </motion.p>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div 
          className="absolute top-1/2 left-10 w-20 h-20 border-2 border-accent/30 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute top-1/3 right-10 w-12 h-12 bg-primary/20 rounded-lg"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;