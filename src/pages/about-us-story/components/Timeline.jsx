import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const Timeline = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const content = {
    fr: {
      title: "Notre Parcours",
      subtitle: "Les moments clés de notre histoire",
      milestones: [
        {
          year: "2018",
          title: "Ouverture du Café",
          description: "Lancement de Café Rahiq dans le cœur historique de Tangier avec 15 places assises.",
          icon: "Coffee",
          color: "bg-primary"
        },
        {
          year: "2019",
          title: "Expansion de l\'Espace",
          description: "Agrandissement du café avec une terrasse extérieure et 30 places supplémentaires.",
          icon: "Home",
          color: "bg-accent"
        },
        {
          year: "2020",
          title: "Adaptation COVID",
          description: "Mise en place de services de livraison et commandes en ligne pendant la pandémie.",
          icon: "Truck",
          color: "bg-secondary"
        },
        {
          year: "2021",
          title: "Certification Bio",
          description: "Obtention de la certification biologique pour tous nos grains de café.",
          icon: "Leaf",
          color: "bg-success"
        },
        {
          year: "2022",
          title: "Prix Excellence",
          description: "Récompensé comme \'Meilleur Café de Tangier\' par l\'Association Touristique Locale.",
          icon: "Award",
          color: "bg-warning"
        },
        {
          year: "2023",
          title: "Partenariats Locaux",
          description: "Collaboration avec 5 producteurs locaux pour un approvisionnement durable.",
          icon: "Handshake",
          color: "bg-primary"
        }
      ]
    },
    ar: {
      title: "رحلتنا",
      subtitle: "اللحظات المفصلية في تاريخنا",
      milestones: [
        {
          year: "2018",
          title: "افتتاح المقهى",
          description: "إطلاق مقهى رحيق في قلب طنجة التاريخي مع 15 مقعداً.",
          icon: "Coffee",
          color: "bg-primary"
        },
        {
          year: "2019",
          title: "توسيع المساحة",
          description: "توسيع المقهى بشرفة خارجية و30 مقعداً إضافياً.",
          icon: "Home",
          color: "bg-accent"
        },
        {
          year: "2020",
          title: "التكيف مع كوفيد",
          description: "تنفيذ خدمات التوصيل والطلبات عبر الإنترنت خلال الجائحة.",
          icon: "Truck",
          color: "bg-secondary"
        },
        {
          year: "2021",
          title: "شهادة عضوية",
          description: "الحصول على شهادة عضوية لجميع حبوب القهوة لدينا.",
          icon: "Leaf",
          color: "bg-success"
        },
        {
          year: "2022",
          title: "جائزة التميز",
          description: "حصلنا على جائزة \'أفضل مقهى في طنجة\' من الجمعية السياحية المحلية.",
          icon: "Award",
          color: "bg-warning"
        },
        {
          year: "2023",
          title: "شراكات محلية",
          description: "التعاون مع 5 منتجين محليين للحصول على إمدادات مستدامة.",
          icon: "Handshake",
          color: "bg-primary"
        }
      ]
    },
    en: {
      title: "Our Journey",
      subtitle: "Key moments in our history",
      milestones: [
        {
          year: "2018",
          title: "Café Opening",
          description: "Launch of Café Rahiq in the historic heart of Tangier with 15 seats.",
          icon: "Coffee",
          color: "bg-primary"
        },
        {
          year: "2019",
          title: "Space Expansion",
          description: "Café expansion with outdoor terrace and 30 additional seats.",
          icon: "Home",
          color: "bg-accent"
        },
        {
          year: "2020",
          title: "COVID Adaptation",
          description: "Implementation of delivery services and online ordering during the pandemic.",
          icon: "Truck",
          color: "bg-secondary"
        },
        {
          year: "2021",
          title: "Organic Certification",
          description: "Obtained organic certification for all our coffee beans.",
          icon: "Leaf",
          color: "bg-success"
        },
        {
          year: "2022",
          title: "Excellence Award",
          description: "Awarded \'Best Café in Tangier\' by the Local Tourism Association.",
          icon: "Award",
          color: "bg-warning"
        },
        {
          year: "2023",
          title: "Local Partnerships",
          description: "Collaboration with 5 local producers for sustainable sourcing.",
          icon: "Handshake",
          color: "bg-primary"
        }
      ]
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
            {content?.[currentLanguage]?.title}
          </h2>
          <p className="font-body text-xl text-accent">
            {content?.[currentLanguage]?.subtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border hidden lg:block" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {content?.[currentLanguage]?.milestones?.map((milestone, index) => (
              <motion.div 
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex-col lg:space-x-8`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Content Card */}
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} mb-8 lg:mb-0`}>
                  <motion.div 
                    className="bg-card border border-border rounded-xl p-6 shadow-warm-lg hover:shadow-warm-xl transition-all duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 ${milestone?.color} rounded-full flex items-center justify-center`}>
                        <Icon name={milestone?.icon} size={20} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-primary">
                          {milestone?.title}
                        </h3>
                        <p className="font-body text-sm text-accent font-medium">
                          {milestone?.year}
                        </p>
                      </div>
                    </div>
                    <p className="font-body text-text-secondary leading-relaxed">
                      {milestone?.description}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className="relative z-10 hidden lg:block">
                  <motion.div 
                    className={`w-6 h-6 ${milestone?.color} rounded-full border-4 border-background shadow-warm-md`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                  />
                </div>

                {/* Empty Space for Alternating Layout */}
                <div className="w-full lg:w-5/12 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline (Vertical) */}
        <div className="lg:hidden mt-12">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            
            {content?.[currentLanguage]?.milestones?.map((milestone, index) => (
              <motion.div 
                key={index}
                className="relative flex items-start space-x-6 pb-12"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`relative z-10 w-4 h-4 ${milestone?.color} rounded-full border-2 border-background mt-2`} />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name={milestone?.icon} size={16} className="text-primary" />
                    <span className="font-body text-sm text-accent font-medium">
                      {milestone?.year}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">
                    {milestone?.title}
                  </h3>
                  <p className="font-body text-text-secondary text-sm leading-relaxed">
                    {milestone?.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;