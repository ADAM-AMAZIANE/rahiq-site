import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialMediaSection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const sectionContent = {
    fr: {
      title: "Suivez-Nous Sur Les Réseaux",
      subtitle: "Restez connectés avec notre communauté café",
      followButton: "Nous Suivre",
      instagramHandle: "@caferahiq_tanger"
    },
    ar: {
      title: "تابعونا على وسائل التواصل",
      subtitle: "ابقوا على تواصل مع مجتمع القهوة لدينا",
      followButton: "تابعونا",
      instagramHandle: "@caferahiq_tanger"
    },
    en: {
      title: "Follow Us On Social Media",
      subtitle: "Stay connected with our coffee community",
      followButton: "Follow Us",
      instagramHandle: "@caferahiq_tanger"
    }
  };

  const socialPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      caption: {
        fr: "Notre nouveau latte art du jour ☕✨",
        ar: "فن اللاتيه الجديد لليوم ☕✨",
        en: "Our new latte art of the day ☕✨"
      },
      likes: 234,
      platform: "instagram"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      caption: {
        fr: "Ambiance cosy pour votre pause café 🌟",
        ar: "أجواء مريحة لاستراحة القهوة 🌟",
        en: "Cozy atmosphere for your coffee break 🌟"
      },
      likes: 189,
      platform: "instagram"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      caption: {
        fr: "Pâtisseries fraîches du matin 🥐",
        ar: "معجنات الصباح الطازجة 🥐",
        en: "Fresh morning pastries 🥐"
      },
      likes: 156,
      platform: "instagram"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      caption: {
        fr: "Vue magnifique depuis notre terrasse 🌅",
        ar: "منظر رائع من شرفتنا 🌅",
        en: "Beautiful view from our terrace 🌅"
      },
      likes: 298,
      platform: "instagram"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      caption: {
        fr: "Thé à la menthe traditionnel 🍃",
        ar: "شاي النعناع التقليدي 🍃",
        en: "Traditional mint tea 🍃"
      },
      likes: 167,
      platform: "instagram"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      caption: {
        fr: "Soirée musicale au café 🎵",
        ar: "أمسية موسيقية في المقهى 🎵",
        en: "Musical evening at the café 🎵"
      },
      likes: 312,
      platform: "instagram"
    }
  ];

  const socialLinks = [
    {
      platform: "Instagram",
      icon: "Instagram",
      url: "https://instagram.com/caferahiq_tanger",
      color: "from-pink-500 to-purple-600",
      followers: "2.5K"
    },
    {
      platform: "Facebook",
      icon: "Facebook",
      url: "https://facebook.com/caferahiq",
      color: "from-blue-600 to-blue-700",
      followers: "1.8K"
    },
    {
      platform: "Twitter",
      icon: "Twitter",
      url: "https://twitter.com/caferahiq",
      color: "from-blue-400 to-blue-500",
      followers: "950"
    }
  ];

  const content = sectionContent?.[currentLanguage];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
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
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto mb-8">
            {content?.subtitle}
          </p>
          
          {/* Social Media Links */}
          <div className="flex justify-center space-x-6">
            {socialLinks?.map((social) => (
              <motion.a
                key={social?.platform}
                href={social?.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative p-4 rounded-2xl bg-gradient-to-r ${social?.color} text-white shadow-warm-lg hover:shadow-warm-xl transition-all duration-300`}
              >
                <div className="flex flex-col items-center space-y-2">
                  <Icon name={social?.icon} size={32} />
                  <div className="text-center">
                    <p className="font-body text-sm font-medium">{social?.platform}</p>
                    <p className="font-caption text-xs opacity-90">{social?.followers}</p>
                  </div>
                </div>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Instagram Feed Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {socialPosts?.map((post) => (
            <motion.div
              key={post?.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Post Image */}
              <Image
                src={post?.image}
                alt={post?.caption?.[currentLanguage]}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-body mb-2 line-clamp-2">
                  {post?.caption?.[currentLanguage]}
                </p>
                
                <div className="flex items-center space-x-2 text-white">
                  <Icon name="Heart" size={16} className="fill-current text-red-500" />
                  <span className="font-caption text-xs">{post?.likes}</span>
                </div>
              </div>
              
              {/* Instagram Icon */}
              <div className="absolute top-3 right-3 w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Icon name="Instagram" size={16} className="text-white" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Follow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="bg-card rounded-3xl p-8 shadow-warm-lg max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <Icon name="Instagram" size={24} className="text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-heading text-xl font-bold text-primary">
                  {content?.instagramHandle}
                </h3>
                <p className="font-body text-sm text-text-secondary">
                  {currentLanguage === 'fr' ? 'Suivez nos dernières actualités' : 
                   currentLanguage === 'ar' ? 'تابعوا آخر أخبارنا' : 'Follow our latest updates'}
                </p>
              </div>
            </div>
            
            <motion.a
              href="https://instagram.com/caferahiq_tanger"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-body font-medium shadow-warm-lg hover:shadow-warm-xl transition-all duration-300"
            >
              <Icon name="Plus" size={20} />
              <span>{content?.followButton}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialMediaSection;