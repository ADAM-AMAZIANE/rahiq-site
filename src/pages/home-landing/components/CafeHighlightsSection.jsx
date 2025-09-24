import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CafeHighlightsSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const sectionContent = {
    fr: {
      title: "Pourquoi Choisir Café Rahiq ?",
      subtitle: "Une expérience café authentique au cœur de Tanger"
    },
    ar: {
      title: "لماذا تختار مقهى رحيق؟",
      subtitle: "تجربة قهوة أصيلة في قلب طنجة"
    },
    en: {
      title: "Why Choose Café Rahiq?",
      subtitle: "An authentic coffee experience in the heart of Tangier"
    }
  };

  const highlights = [
    {
      id: 1,
      icon: "Coffee",
      title: {
        fr: "Café Premium",
        ar: "قهوة فاخرة",
        en: "Premium Coffee"
      },
      description: {
        fr: "Grains sélectionnés et torréfiés artisanalement pour une saveur exceptionnelle",
        ar: "حبوب مختارة ومحمصة يدوياً للحصول على نكهة استثنائية",
        en: "Hand-selected and artisanally roasted beans for exceptional flavor"
      },
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1061&q=80"
    },
    {
      id: 2,
      icon: "Users",
      title: {
        fr: "Ambiance Chaleureuse",
        ar: "أجواء دافئة",
        en: "Warm Atmosphere"
      },
      description: {
        fr: "Un espace accueillant mêlant design moderne et touches traditionnelles marocaines",
        ar: "مساحة ترحيبية تمزج بين التصميم الحديث واللمسات المغربية التقليدية",
        en: "A welcoming space blending modern design with traditional Moroccan touches"
      },
      image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 3,
      icon: "MapPin",
      title: {
        fr: "Emplacement Idéal",
        ar: "موقع مثالي",
        en: "Perfect Location"
      },
      description: {
        fr: "Situé au centre de Tanger, facilement accessible avec vue sur la médina",
        ar: "يقع في وسط طنجة، سهل الوصول مع إطلالة على المدينة القديمة",
        en: "Located in central Tangier, easily accessible with medina views"
      },
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 4,
      icon: "Clock",
      title: {
        fr: "Service Rapide",
        ar: "خدمة سريعة",
        en: "Fast Service"
      },
      description: {
        fr: "Équipe professionnelle dédiée à vous offrir une expérience client exceptionnelle",
        ar: "فريق محترف مكرس لتقديم تجربة عملاء استثنائية",
        en: "Professional team dedicated to providing exceptional customer experience"
      },
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  const stats = [
    {
      id: 1,
      number: "500+",
      label: {
        fr: "Clients Satisfaits",
        ar: "عميل راضٍ",
        en: "Happy Customers"
      }
    },
    {
      id: 2,
      number: "50+",
      label: {
        fr: "Variétés de Café",
        ar: "نوع من القهوة",
        en: "Coffee Varieties"
      }
    },
    {
      id: 3,
      number: "3",
      label: {
        fr: "Années d\'Excellence",
        ar: "سنوات من التميز",
        en: "Years of Excellence"
      }
    },
    {
      id: 4,
      number: "24/7",
      label: {
        fr: "Service Client",
        ar: "خدمة العملاء",
        en: "Customer Service"
      }
    }
  ];

  const content = sectionContent?.[currentLanguage];

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-5"
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent rounded-full blur-2xl" />
      </motion.div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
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
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto">
            {content?.subtitle}
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {highlights?.map((highlight, index) => (
            <motion.div
              key={highlight?.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                {/* Image */}
                <div className="relative w-full md:w-1/2 h-64 rounded-2xl overflow-hidden">
                  <Image
                    src={highlight?.image}
                    alt={highlight?.title?.[currentLanguage]}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                  
                  {/* Floating Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="absolute top-4 right-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-warm-lg"
                  >
                    <Icon name={highlight?.icon} size={24} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4">
                    {highlight?.title?.[currentLanguage]}
                  </h3>
                  <p className="font-body text-lg text-text-secondary leading-relaxed">
                    {highlight?.description?.[currentLanguage]}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card rounded-3xl p-8 md:p-12 shadow-warm-lg"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats?.map((stat, index) => (
              <motion.div
                key={stat?.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, delay: index * 0.2 }}
                  className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2"
                >
                  {stat?.number}
                </motion.div>
                <p className="font-body text-sm md:text-base text-text-secondary">
                  {stat?.label?.[currentLanguage]}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CafeHighlightsSection;