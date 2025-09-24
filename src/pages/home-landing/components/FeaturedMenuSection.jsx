import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedMenuSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const sectionContent = {
    fr: {
      title: "Nos Spécialités",
      subtitle: "Découvrez nos créations signature",
      viewMenuButton: "Voir le menu complet"
    },
    ar: {
      title: "تخصصاتنا",
      subtitle: "اكتشفوا إبداعاتنا المميزة",
      viewMenuButton: "عرض القائمة الكاملة"
    },
    en: {
      title: "Our Specialties",
      subtitle: "Discover our signature creations",
      viewMenuButton: "View full menu"
    }
  };

  const featuredItems = [
    {
      id: 1,
      name: {
        fr: "Café Rahiq Signature",
        ar: "قهوة رحيق المميزة",
        en: "Rahiq Signature Coffee"
      },
      description: {
        fr: "Mélange unique de café arabica marocain avec des épices traditionnelles",
        ar: "مزيج فريد من القهوة العربية المغربية مع التوابل التقليدية",
        en: "Unique blend of Moroccan arabica coffee with traditional spices"
      },
      price: "45 MAD",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80",
      category: "coffee",
      isPopular: true
    },
    {
      id: 2,
      name: {
        fr: "Thé à la Menthe Premium",
        ar: "شاي النعناع الفاخر",
        en: "Premium Mint Tea"
      },
      description: {
        fr: "Thé vert authentique avec menthe fraîche du jardin",
        ar: "شاي أخضر أصيل مع النعناع الطازج من الحديقة",
        en: "Authentic green tea with fresh garden mint"
      },
      price: "25 MAD",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1064&q=80",
      category: "tea",
      isPopular: false
    },
    {
      id: 3,
      name: {
        fr: "Pâtisserie Marocaine",
        ar: "حلويات مغربية",
        en: "Moroccan Pastries"
      },
      description: {
        fr: "Sélection de pâtisseries traditionnelles faites maison",
        ar: "مجموعة مختارة من الحلويات التقليدية المصنوعة في البيت",
        en: "Selection of traditional homemade pastries"
      },
      price: "35 MAD",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1089&q=80",
      category: "pastry",
      isPopular: true
    },
    {
      id: 4,
      name: {
        fr: "Smoothie Avocat-Miel",
        ar: "عصير الأفوكادو والعسل",
        en: "Avocado-Honey Smoothie"
      },
      description: {
        fr: "Smoothie crémeux à l\'avocat frais et miel d\'acacia",
        ar: "عصير كريمي بالأفوكادو الطازج وعسل الأكاسيا",
        en: "Creamy smoothie with fresh avocado and acacia honey"
      },
      price: "40 MAD",
      image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      category: "smoothie",
      isPopular: false
    }
  ];

  const content = sectionContent?.[currentLanguage];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
            {content?.title}
          </h2>
          <p className="font-body text-xl text-text-secondary max-w-2xl mx-auto">
            {content?.subtitle}
          </p>
        </motion.div>

        {/* Featured Items Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {featuredItems?.map((item) => (
            <motion.div
              key={item?.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-warm-md hover:shadow-warm-xl transition-all duration-300"
            >
              {/* Popular Badge */}
              {item?.isPopular && (
                <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium font-body">
                  {currentLanguage === 'fr' ? 'Populaire' : 
                   currentLanguage === 'ar' ? 'شائع' : 'Popular'}
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item?.image}
                  alt={item?.name?.[currentLanguage]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-heading text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">
                    {item?.name?.[currentLanguage]}
                  </h3>
                  <span className="font-body text-lg font-bold text-primary">
                    {item?.price}
                  </span>
                </div>
                
                <p className="font-body text-sm text-text-secondary mb-4 line-clamp-2">
                  {item?.description?.[currentLanguage]}
                </p>

                {/* Category Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={
                        item?.category === 'coffee' ? 'Coffee' :
                        item?.category === 'tea' ? 'Leaf' :
                        item?.category === 'pastry' ? 'Cookie' : 'Zap'
                      } 
                      size={16} 
                      className="text-accent" 
                    />
                    <span className="font-caption text-xs text-text-secondary capitalize">
                      {item?.category}
                    </span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300"
                    aria-label="Add to favorites"
                  >
                    <Icon name="Heart" size={16} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View Full Menu Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link to="/interactive-menu">
            <Button
              variant="outline"
              size="lg"
              iconName="Menu"
              iconPosition="right"
              className="text-lg px-8 py-4 border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105"
            >
              {content?.viewMenuButton}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedMenuSection;