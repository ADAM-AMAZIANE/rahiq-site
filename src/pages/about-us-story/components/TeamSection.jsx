import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TeamSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [hoveredMember, setHoveredMember] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const content = {
    fr: {
      title: "Notre Équipe",
      subtitle: "Les visages derrière l\'expérience Café Rahiq",
      members: [
        {
          name: "Youssef Benali",
          role: "Fondateur & Maître Torréfacteur",
          bio: "Passionné de café depuis 15 ans, Youssef a perfectionné l'art de la torréfaction à travers ses voyages en Éthiopie et au Brésil.",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Torréfaction", "Dégustation", "Formation"],
          social: { instagram: "@youssef_coffee", linkedin: "youssef-benali" }
        },
        {
          name: "Aicha Benali",
          role: "Co-fondatrice & Directrice",
          bio: "Architecte d'intérieur de formation, Aicha a conçu l'atmosphère chaleureuse de notre café et gère les opérations quotidiennes.",
          image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Design", "Management", "Service Client"],
          social: { instagram: "@aicha_design", linkedin: "aicha-benali" }
        },
        {
          name: "Omar Tazi",
          role: "Chef Barista",
          bio: "Champion national de latte art, Omar forme notre équipe aux techniques avancées de préparation du café.",
          image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Latte Art", "Espresso", "Formation"],
          social: { instagram: "@omar_latteart", linkedin: "omar-tazi" }
        },
        {
          name: "Fatima Alaoui",
          role: "Responsable Pâtisserie",
          bio: "Diplômée de l'École de Pâtisserie de Paris, Fatima crée nos délicieuses pâtisseries fusion franco-marocaines.",
          image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Pâtisserie", "Créativité", "Qualité"],
          social: { instagram: "@fatima_pastry", linkedin: "fatima-alaoui" }
        }
      ]
    },
    ar: {
      title: "فريقنا",
      subtitle: "الوجوه وراء تجربة مقهى رحيق",
      members: [
        {
          name: "يوسف بنعلي",
          role: "المؤسس ومحمص القهوة الرئيسي",
          bio: "شغوف بالقهوة منذ 15 عاماً، أتقن يوسف فن التحميص من خلال رحلاته إلى إثيوبيا والبرازيل.",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["التحميص", "التذوق", "التدريب"],
          social: { instagram: "@youssef_coffee", linkedin: "youssef-benali" }
        },
        {
          name: "عائشة بنعلي",
          role: "المؤسسة المشاركة والمديرة",
          bio: "مهندسة ديكور، صممت عائشة الأجواء الدافئة لمقهانا وتدير العمليات اليومية.",
          image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["التصميم", "الإدارة", "خدمة العملاء"],
          social: { instagram: "@aicha_design", linkedin: "aicha-benali" }
        },
        {
          name: "عمر التازي",
          role: "كبير الباريستا",
          bio: "بطل وطني في فن اللاتيه، يدرب عمر فريقنا على تقنيات تحضير القهوة المتقدمة.",
          image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["فن اللاتيه", "الإسبريسو", "التدريب"],
          social: { instagram: "@omar_latteart", linkedin: "omar-tazi" }
        },
        {
          name: "فاطمة العلوي",
          role: "مسؤولة المعجنات",
          bio: "خريجة مدرسة المعجنات في باريس، تبدع فاطمة معجناتنا اللذيذة المزج الفرنسي المغربي.",
          image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["المعجنات", "الإبداع", "الجودة"],
          social: { instagram: "@fatima_pastry", linkedin: "fatima-alaoui" }
        }
      ]
    },
    en: {
      title: "Our Team",
      subtitle: "The faces behind the Café Rahiq experience",
      members: [
        {
          name: "Youssef Benali",
          role: "Founder & Master Roaster",
          bio: "Passionate about coffee for 15 years, Youssef perfected the art of roasting through his travels to Ethiopia and Brazil.",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Roasting", "Cupping", "Training"],
          social: { instagram: "@youssef_coffee", linkedin: "youssef-benali" }
        },
        {
          name: "Aicha Benali",
          role: "Co-founder & Director",
          bio: "Interior architect by training, Aicha designed the warm atmosphere of our café and manages daily operations.",
          image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Design", "Management", "Customer Service"],
          social: { instagram: "@aicha_design", linkedin: "aicha-benali" }
        },
        {
          name: "Omar Tazi",
          role: "Head Barista",
          bio: "National latte art champion, Omar trains our team in advanced coffee preparation techniques.",
          image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Latte Art", "Espresso", "Training"],
          social: { instagram: "@omar_latteart", linkedin: "omar-tazi" }
        },
        {
          name: "Fatima Alaoui",
          role: "Pastry Manager",
          bio: "Graduate of Paris Pastry School, Fatima creates our delicious Franco-Moroccan fusion pastries.",
          image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          skills: ["Pastry", "Creativity", "Quality"],
          social: { instagram: "@fatima_pastry", linkedin: "fatima-alaoui" }
        }
      ]
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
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
          <p className="font-body text-xl text-accent max-w-2xl mx-auto">
            {content?.[currentLanguage]?.subtitle}
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content?.[currentLanguage]?.members?.map((member, index) => (
            <motion.div 
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredMember(index)}
              onHoverEnd={() => setHoveredMember(null)}
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-warm-lg hover:shadow-warm-xl transition-all duration-300 group-hover:-translate-y-2">
                {/* Member Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={member?.image}
                    alt={member?.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Social Links Overlay */}
                  <motion.div 
                    className="absolute top-4 right-4 space-y-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ 
                      opacity: hoveredMember === index ? 1 : 0,
                      x: hoveredMember === index ? 0 : 20
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <a
                      href={`https://instagram.com/${member?.social?.instagram?.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
                    >
                      <Icon name="Instagram" size={16} className="text-primary" />
                    </a>
                    <a
                      href={`https://linkedin.com/in/${member?.social?.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
                    >
                      <Icon name="Linkedin" size={16} className="text-primary" />
                    </a>
                  </motion.div>
                </div>

                {/* Member Info */}
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-primary mb-1">
                    {member?.name}
                  </h3>
                  <p className="font-body text-sm text-accent font-medium mb-3">
                    {member?.role}
                  </p>
                  <p className="font-body text-sm text-text-secondary leading-relaxed mb-4">
                    {member?.bio}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {member?.skills?.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="px-3 py-1 bg-muted text-xs font-medium text-primary rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join Team CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-muted/50 rounded-2xl p-8 max-w-2xl mx-auto">
            <Icon name="Users" size={48} className="text-primary mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-bold text-primary mb-4">
              {currentLanguage === 'fr' ? 'Rejoignez Notre Équipe' : 
               currentLanguage === 'ar' ? 'انضم إلى فريقنا' : 'Join Our Team'}
            </h3>
            <p className="font-body text-text-secondary mb-6">
              {currentLanguage === 'fr' ? 'Nous recherchons toujours des personnes passionnées pour rejoindre la famille Café Rahiq.' : 
               currentLanguage === 'ar'? 'نبحث دائماً عن أشخاص متحمسين للانضمام إلى عائلة مقهى رحيق.' : 'We are always looking for passionate people to join the Café Rahiq family.'}
            </p>
            <motion.button 
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {currentLanguage === 'fr' ? 'Voir les Offres' : 
               currentLanguage === 'ar' ? 'عرض الوظائف' : 'View Opportunities'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;