import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ValuesSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [expandedValue, setExpandedValue] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const content = {
    fr: {
      title: "Nos Valeurs",
      subtitle: "Les principes qui guident chaque tasse servie",
      values: [
        {
          icon: "Leaf",
          title: "Durabilité",
          shortDesc: "Engagement envers l\'environnement et le commerce équitable",
          fullDesc: `Notre engagement envers la durabilité se reflète dans chaque aspect de notre activité. Nous nous approvisionnons exclusivement auprès de producteurs certifiés biologiques et équitables.\n\nNous utilisons des emballages biodégradables, réduisons notre consommation d'énergie grâce à des équipements éco-efficaces, et participons activement au recyclage local.\n\nNotre objectif est de créer un impact positif sur l'environnement tout en soutenant les communautés de producteurs de café.`,
          image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "100%", label: "Café Bio" },
            { number: "85%", label: "Emballages Recyclables" },
            { number: "12", label: "Producteurs Partenaires" }
          ]
        },
        {
          icon: "Heart",
          title: "Communauté",
          shortDesc: "Créer des liens et soutenir la communauté locale de Tangier",
          fullDesc: `Café Rahiq est plus qu'un simple café - c'est un pilier de la communauté tangéroise. Nous organisons régulièrement des événements culturels, des expositions d'art local, et des soirées musicales.\n\nNous collaborons avec des artistes locaux, soutenons les initiatives étudiantes, et offrons un espace de travail gratuit aux entrepreneurs locaux.\n\nNotre programme de fidélité récompense nos clients réguliers et nous participons activement aux festivals et événements de la ville.`,
          image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "50+", label: "Événements/An" },
            { number: "25", label: "Artistes Soutenus" },
            { number: "500+", label: "Membres Fidèles" }
          ]
        },
        {
          icon: "Award",
          title: "Excellence",
          shortDesc: "Qualité supérieure dans chaque tasse et service impeccable",
          fullDesc: `L'excellence est au cœur de tout ce que nous faisons. Nos baristas sont formés aux techniques les plus avancées et participent régulièrement à des compétitions nationales et internationales.\n\nNous sélectionnons méticuleusement nos grains, contrôlons chaque étape de la torréfaction, et maintenons des standards de qualité stricts pour tous nos produits.\n\nNotre service client exceptionnel et notre attention aux détails font de chaque visite une expérience mémorable.`,
          image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "4.9/5", label: "Note Moyenne" },
            { number: "3", label: "Prix Reçus" },
            { number: "98%", label: "Satisfaction Client" }
          ]
        }
      ]
    },
    ar: {
      title: "قيمنا",
      subtitle: "المبادئ التي توجه كل كوب نقدمه",
      values: [
        {
          icon: "Leaf",
          title: "الاستدامة",
          shortDesc: "الالتزام بالبيئة والتجارة العادلة",
          fullDesc: `يتجلى التزامنا بالاستدامة في كل جانب من جوانب عملنا. نحن نتزود حصرياً من منتجين معتمدين عضوياً وعادلاً.\n\nنستخدم عبوات قابلة للتحلل، نقلل من استهلاك الطاقة من خلال معدات صديقة للبيئة، ونشارك بنشاط في إعادة التدوير المحلي.\n\nهدفنا هو خلق تأثير إيجابي على البيئة مع دعم مجتمعات منتجي القهوة.`,
          image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "100%", label: "قهوة عضوية" },
            { number: "85%", label: "عبوات قابلة للتدوير" },
            { number: "12", label: "منتجين شركاء" }
          ]
        },
        {
          icon: "Heart",
          title: "المجتمع",
          shortDesc: "خلق الروابط ودعم المجتمع المحلي في طنجة",
          fullDesc: `مقهى رحيق أكثر من مجرد مقهى - إنه ركيزة في المجتمع الطنجي. ننظم بانتظام فعاليات ثقافية ومعارض فنية محلية وأمسيات موسيقية.\n\nنتعاون مع الفنانين المحليين، ندعم المبادرات الطلابية، ونوفر مساحة عمل مجانية لرجال الأعمال المحليين.\n\nبرنامج الولاء لدينا يكافئ عملاءنا المنتظمين ونشارك بنشاط في مهرجانات وفعاليات المدينة.`,
          image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "50+", label: "فعالية/سنة" },
            { number: "25", label: "فنان مدعوم" },
            { number: "500+", label: "عضو مخلص" }
          ]
        },
        {
          icon: "Award",
          title: "التميز",
          shortDesc: "جودة فائقة في كل كوب وخدمة لا تشوبها شائبة",
          fullDesc: `التميز في قلب كل ما نقوم به. يتم تدريب الباريستا لدينا على أحدث التقنيات ويشاركون بانتظام في المسابقات الوطنية والدولية.\n\nنختار حبوبنا بعناية فائقة، نتحكم في كل مرحلة من مراحل التحميص، ونحافظ على معايير جودة صارمة لجميع منتجاتنا.\n\nخدمة العملاء الاستثنائية واهتمامنا بالتفاصيل يجعل كل زيارة تجربة لا تُنسى.`,
          image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "4.9/5", label: "تقييم متوسط" },
            { number: "3", label: "جوائز مستلمة" },
            { number: "98%", label: "رضا العملاء" }
          ]
        }
      ]
    },
    en: {
      title: "Our Values",
      subtitle: "The principles that guide every cup served",
      values: [
        {
          icon: "Leaf",
          title: "Sustainability",
          shortDesc: "Commitment to environment and fair trade",
          fullDesc: `Our commitment to sustainability is reflected in every aspect of our business. We source exclusively from certified organic and fair trade producers.\n\nWe use biodegradable packaging, reduce our energy consumption through eco-efficient equipment, and actively participate in local recycling.\n\nOur goal is to create a positive impact on the environment while supporting coffee producer communities.`,
          image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "100%", label: "Organic Coffee" },
            { number: "85%", label: "Recyclable Packaging" },
            { number: "12", label: "Partner Producers" }
          ]
        },
        {
          icon: "Heart",
          title: "Community",
          shortDesc: "Creating connections and supporting Tangier\'s local community",
          fullDesc: `Café Rahiq is more than just a café - it's a pillar of the Tangier community. We regularly organize cultural events, local art exhibitions, and musical evenings.\n\nWe collaborate with local artists, support student initiatives, and offer free workspace to local entrepreneurs.\n\nOur loyalty program rewards our regular customers and we actively participate in the city's festivals and events.`,
          image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "50+", label: "Events/Year" },
            { number: "25", label: "Supported Artists" },
            { number: "500+", label: "Loyal Members" }
          ]
        },
        {
          icon: "Award",
          title: "Excellence",
          shortDesc: "Superior quality in every cup and impeccable service",
          fullDesc: `Excellence is at the heart of everything we do. Our baristas are trained in the most advanced techniques and regularly participate in national and international competitions.\n\nWe meticulously select our beans, control every stage of roasting, and maintain strict quality standards for all our products.\n\nOur exceptional customer service and attention to detail make every visit a memorable experience.`,
          image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          stats: [
            { number: "4.9/5", label: "Average Rating" },
            { number: "3", label: "Awards Received" },
            { number: "98%", label: "Customer Satisfaction" }
          ]
        }
      ]
    }
  };

  const toggleExpanded = (index) => {
    setExpandedValue(expandedValue === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-secondary/10">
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

        {/* Values Grid */}
        <div className="space-y-16">
          {content?.[currentLanguage]?.values?.map((value, index) => (
            <motion.div 
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                    <Icon name={value?.icon} size={32} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading text-3xl font-bold text-primary">
                      {value?.title}
                    </h3>
                  </div>
                </div>

                <p className="font-body text-lg text-text-secondary leading-relaxed">
                  {value?.shortDesc}
                </p>

                {/* Expandable Content */}
                <motion.div
                  initial={false}
                  animate={{ height: expandedValue === index ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-4">
                    {value?.fullDesc?.split('\n\n')?.map((paragraph, pIndex) => (
                      <p key={pIndex} className="font-body text-text-secondary leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </motion.div>

                <button
                  onClick={() => toggleExpanded(index)}
                  className="flex items-center space-x-2 text-primary hover:text-accent transition-colors duration-200 font-medium"
                >
                  <span>
                    {expandedValue === index 
                      ? (currentLanguage === 'fr' ? 'Voir moins' : 
                         currentLanguage === 'ar' ? 'عرض أقل' : 'Show less')
                      : (currentLanguage === 'fr' ? 'En savoir plus' : 
                         currentLanguage === 'ar' ? 'اعرف المزيد' : 'Learn more')
                    }
                  </span>
                  <Icon 
                    name="ChevronDown" 
                    size={16} 
                    className={`transition-transform duration-200 ${
                      expandedValue === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 pt-6">
                  {value?.stats?.map((stat, statIndex) => (
                    <motion.div 
                      key={statIndex}
                      className="text-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.2 + statIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="text-2xl md:text-3xl font-bold text-primary font-heading">
                        {stat?.number}
                      </div>
                      <div className="text-sm text-text-secondary font-body">
                        {stat?.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <motion.div 
                className={`relative ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-warm-lg">
                  <Image
                    src={value?.image}
                    alt={value?.title}
                    className="w-full h-80 lg:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-white/90 rounded-xl flex items-center justify-center">
                    <Icon name={value?.icon} size={24} className="text-primary" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;