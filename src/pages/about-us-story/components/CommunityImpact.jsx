import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CommunityImpact = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const content = {
    fr: {
      title: "Notre Impact Communautaire",
      subtitle: "Comment Café Rahiq contribue à la vie sociale et culturelle de Tangier",
      initiatives: [
        {
          icon: "GraduationCap",
          title: "Programme Éducatif",
          description: "Bourses d\'études pour 15 étudiants locaux chaque année",
          impact: "45 étudiants soutenus depuis 2020",
          image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Palette",
          title: "Soutien Artistique",
          description: "Exposition mensuelle d\'artistes locaux dans notre espace",
          impact: "120 œuvres exposées, 25 artistes soutenus",
          image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Recycle",
          title: "Initiative Verte",
          description: "Programme de recyclage et réduction des déchets",
          impact: "2 tonnes de déchets recyclés en 2023",
          image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Users",
          title: "Événements Communautaires",
          description: "Organisation d\'événements culturels et sociaux",
          impact: "50+ événements organisés chaque année",
          image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ],
      partnerships: [
        {
          name: "Université Abdelmalek Essaâdi",
          type: "Éducation",
          description: "Partenariat pour stages et projets étudiants"
        },
        {
          name: "Association des Artistes de Tangier",
          type: "Culture",
          description: "Promotion de l\'art local et expositions"
        },
        {
          name: "Coopérative Bio du Rif",
          type: "Agriculture",
          description: "Approvisionnement direct et équitable"
        },
        {
          name: "Centre Social Al-Amal",
          type: "Social",
          description: "Programmes d\'aide aux familles défavorisées"
        }
      ],
      testimonial: {
        text: "Café Rahiq n'est pas seulement un lieu de rencontre, c'est un véritable catalyseur de changement social dans notre quartier. Leur soutien aux jeunes artistes et étudiants fait une réelle différence.",
        author: "Dr. Amina Tazi",
        role: "Directrice du Centre Culturel de Tangier"
      }
    },
    ar: {
      title: "تأثيرنا المجتمعي",
      subtitle: "كيف يساهم مقهى رحيق في الحياة الاجتماعية والثقافية لطنجة",
      initiatives: [
        {
          icon: "GraduationCap",
          title: "البرنامج التعليمي",
          description: "منح دراسية لـ 15 طالباً محلياً كل عام",
          impact: "45 طالباً مدعوماً منذ 2020",
          image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Palette",
          title: "الدعم الفني",
          description: "معرض شهري للفنانين المحليين في مساحتنا",
          impact: "120 عملاً معروضاً، 25 فناناً مدعوماً",
          image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Recycle",
          title: "المبادرة الخضراء",
          description: "برنامج إعادة التدوير وتقليل النفايات",
          impact: "2 طن من النفايات المعاد تدويرها في 2023",
          image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Users",
          title: "الفعاليات المجتمعية",
          description: "تنظيم الفعاليات الثقافية والاجتماعية",
          impact: "50+ فعالية منظمة كل عام",
          image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ],
      partnerships: [
        {
          name: "جامعة عبد المالك السعدي",
          type: "التعليم",
          description: "شراكة للتدريب والمشاريع الطلابية"
        },
        {
          name: "جمعية فناني طنجة",
          type: "الثقافة",
          description: "ترويج الفن المحلي والمعارض"
        },
        {
          name: "تعاونية الريف العضوية",
          type: "الزراعة",
          description: "التزود المباشر والعادل"
        },
        {
          name: "المركز الاجتماعي الأمل",
          type: "اجتماعي",
          description: "برامج مساعدة الأسر المحتاجة"
        }
      ],
      testimonial: {
        text: "مقهى رحيق ليس مجرد مكان للقاء، إنه محفز حقيقي للتغيير الاجتماعي في حينا. دعمهم للفنانين الشباب والطلاب يحدث فرقاً حقيقياً.",
        author: "د. أمينة التازي",
        role: "مديرة المركز الثقافي لطنجة"
      }
    },
    en: {
      title: "Our Community Impact",
      subtitle: "How Café Rahiq contributes to Tangier's social and cultural life",
      initiatives: [
        {
          icon: "GraduationCap",
          title: "Educational Program",
          description: "Scholarships for 15 local students each year",
          impact: "45 students supported since 2020",
          image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Palette",
          title: "Artistic Support",
          description: "Monthly exhibition of local artists in our space",
          impact: "120 works exhibited, 25 artists supported",
          image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Recycle",
          title: "Green Initiative",
          description: "Recycling program and waste reduction",
          impact: "2 tons of waste recycled in 2023",
          image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          icon: "Users",
          title: "Community Events",
          description: "Organization of cultural and social events",
          impact: "50+ events organized each year",
          image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ],
      partnerships: [
        {
          name: "Abdelmalek Essaâdi University",
          type: "Education",
          description: "Partnership for internships and student projects"
        },
        {
          name: "Tangier Artists Association",
          type: "Culture",
          description: "Promotion of local art and exhibitions"
        },
        {
          name: "Rif Organic Cooperative",
          type: "Agriculture",
          description: "Direct and fair sourcing"
        },
        {
          name: "Al-Amal Social Center",
          type: "Social",
          description: "Aid programs for disadvantaged families"
        }
      ],
      testimonial: {
        text: "Café Rahiq is not just a meeting place, it's a real catalyst for social change in our neighborhood. Their support for young artists and students makes a real difference.",
        author: "Dr. Amina Tazi",
        role: "Director of Tangier Cultural Center"
      }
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
          <p className="font-body text-xl text-accent max-w-3xl mx-auto">
            {content?.[currentLanguage]?.subtitle}
          </p>
        </motion.div>

        {/* Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {content?.[currentLanguage]?.initiatives?.map((initiative, index) => (
            <motion.div 
              key={index}
              className="group relative bg-card border border-border rounded-2xl overflow-hidden shadow-warm-lg hover:shadow-warm-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              {/* Background Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={initiative?.image}
                  alt={initiative?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                
                {/* Icon */}
                <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 rounded-xl flex items-center justify-center">
                  <Icon name={initiative?.icon} size={24} className="text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-primary mb-2">
                  {initiative?.title}
                </h3>
                <p className="font-body text-sm text-text-secondary mb-4 leading-relaxed">
                  {initiative?.description}
                </p>
                <div className="bg-muted rounded-lg p-3">
                  <p className="font-body text-xs text-primary font-medium">
                    {initiative?.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partnerships Section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading text-3xl font-bold text-primary text-center mb-12">
            {currentLanguage === 'fr' ? 'Nos Partenaires' : 
             currentLanguage === 'ar' ? 'شركاؤنا' : 'Our Partners'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content?.[currentLanguage]?.partnerships?.map((partner, index) => (
              <motion.div 
                key={index}
                className="flex items-center space-x-4 p-6 bg-card border border-border rounded-xl hover:shadow-warm-md transition-all duration-300"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Handshake" size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-heading text-lg font-bold text-primary mb-1">
                    {partner?.name}
                  </h4>
                  <p className="font-body text-xs text-accent font-medium mb-2">
                    {partner?.type}
                  </p>
                  <p className="font-body text-sm text-text-secondary">
                    {partner?.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonial */}
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-br from-muted/50 to-secondary/20 rounded-2xl p-8 md:p-12 relative">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Quote" size={24} className="text-primary" />
            </div>
            
            <blockquote className="font-body text-lg md:text-xl text-text-secondary italic leading-relaxed mb-8">
              "{content?.[currentLanguage]?.testimonial?.text}"
            </blockquote>
            
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Icon name="User" size={24} className="text-primary" />
              </div>
              <div className="text-left">
                <p className="font-heading text-lg font-bold text-primary">
                  {content?.[currentLanguage]?.testimonial?.author}
                </p>
                <p className="font-body text-sm text-accent">
                  {content?.[currentLanguage]?.testimonial?.role}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunityImpact;