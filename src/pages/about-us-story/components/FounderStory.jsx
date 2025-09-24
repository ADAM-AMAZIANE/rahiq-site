import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const FounderStory = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const content = {
    fr: {
      title: "L\'Histoire de nos Fondateurs",
      subtitle: "Une passion née à Tangier",
      founderName: "Youssef & Aicha Benali",
      founderTitle: "Fondateurs & Propriétaires",
      story: `Notre aventure a commencé en 2018 lorsque Youssef et Aicha, passionnés de café et amoureux de Tangier, ont décidé de créer un espace unique qui célèbre la richesse culturelle de notre ville.\n\nAprès avoir voyagé à travers le monde et découvert différentes cultures du café, ils ont voulu ramener cette expérience internationale tout en préservant l'authenticité marocaine.\n\nLe nom "Rahiq" signifie "nectar" en arabe, symbolisant la pureté et la douceur que nous apportons à chaque tasse servie.`,
      quote: "Nous croyons que chaque café raconte une histoire, et nous voulons que la nôtre soit celle de Tangier.",
      values: [
        { icon: "Heart", title: "Passion", desc: "L\'amour du café authentique" },
        { icon: "Users", title: "Communauté", desc: "Créer des liens sociaux" },
        { icon: "Leaf", title: "Durabilité", desc: "Respect de l\'environnement" }
      ]
    },
    ar: {
      title: "قصة مؤسسينا",
      subtitle: "شغف وُلد في طنجة",
      founderName: "يوسف وعائشة بنعلي",
      founderTitle: "المؤسسان والمالكان",
      story: `بدأت مغامرتنا في عام 2018 عندما قرر يوسف وعائشة، المتحمسان للقهوة والعاشقان لطنجة، إنشاء مساحة فريدة تحتفل بالثراء الثقافي لمدينتنا.\n\nبعد السفر حول العالم واكتشاف ثقافات القهوة المختلفة، أرادا إحضار هذه التجربة الدولية مع الحفاظ على الأصالة المغربية.\n\nاسم "رحيق" يعني "الرحيق" باللغة العربية، يرمز إلى النقاء والحلاوة التي نقدمها في كل كوب نقدمه.`,
      quote: "نؤمن أن كل قهوة تحكي قصة، ونريد أن تكون قصتنا هي قصة طنجة.",
      values: [
        { icon: "Heart", title: "الشغف", desc: "حب القهوة الأصيلة" },
        { icon: "Users", title: "المجتمع", desc: "خلق الروابط الاجتماعية" },
        { icon: "Leaf", title: "الاستدامة", desc: "احترام البيئة" }
      ]
    },
    en: {
      title: "Our Founders\' Story",
      subtitle: "A passion born in Tangier",
      founderName: "Youssef & Aicha Benali",
      founderTitle: "Founders & Owners",
      story: `Our adventure began in 2018 when Youssef and Aicha, passionate about coffee and lovers of Tangier, decided to create a unique space that celebrates the cultural richness of our city.\n\nAfter traveling around the world and discovering different coffee cultures, they wanted to bring this international experience while preserving Moroccan authenticity.\n\nThe name "Rahiq" means "nectar" in Arabic, symbolizing the purity and sweetness we bring to every cup served.`,
      quote: "We believe that every coffee tells a story, and we want ours to be the story of Tangier.",
      values: [
        { icon: "Heart", title: "Passion", desc: "Love for authentic coffee" },
        { icon: "Users", title: "Community", desc: "Creating social bonds" },
        { icon: "Leaf", title: "Sustainability", desc: "Environmental respect" }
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
          <p className="font-body text-xl text-accent">
            {content?.[currentLanguage]?.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Founder Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-warm-lg">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Founders Youssef and Aicha Benali"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            
            {/* Founder Info Card */}
            <motion.div 
              className="absolute -bottom-8 -right-8 bg-card border border-border rounded-xl p-6 shadow-warm-lg max-w-xs"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-lg font-bold text-primary mb-1">
                {content?.[currentLanguage]?.founderName}
              </h3>
              <p className="font-body text-sm text-text-secondary">
                {content?.[currentLanguage]?.founderTitle}
              </p>
            </motion.div>
          </motion.div>

          {/* Story Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {/* Story Text */}
            <div className="space-y-6">
              {content?.[currentLanguage]?.story?.split('\n\n')?.map((paragraph, index) => (
                <p key={index} className="font-body text-lg text-text-secondary leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Quote */}
            <motion.blockquote 
              className="border-l-4 border-accent pl-6 py-4 bg-muted rounded-r-lg"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="font-body text-lg italic text-primary font-medium">
                "{content?.[currentLanguage]?.quote}"
              </p>
            </motion.blockquote>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {content?.[currentLanguage]?.values?.map((value, index) => (
                <motion.div 
                  key={index}
                  className="text-center p-6 bg-card border border-border rounded-xl hover:shadow-warm-md transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name={value?.icon} size={24} className="text-primary" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-primary mb-2">
                    {value?.title}
                  </h4>
                  <p className="font-body text-sm text-text-secondary">
                    {value?.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;