import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InstagramFeed = ({ currentLanguage }) => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock Instagram posts data
  const mockInstagramPosts = [
    {
      id: 'ig_1',
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=400&fit=crop',
      caption: {
        fr: 'Café parfait pour commencer la journée ☕️ #CafeRahiq #Tangier',
        ar: 'قهوة مثالية لبدء اليوم ☕️ #مقهى_رحيق #طنجة',
        en: 'Perfect coffee to start the day ☕️ #CafeRahiq #Tangier'
      },
      likes: 127,
      comments: 23,
      timestamp: '2h',
      type: 'image'
    },
    {
      id: 'ig_2',
      src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
      caption: {
        fr: 'Ambiance chaleureuse et accueillante 🌟 #AtmosphereCozy',
        ar: 'أجواء دافئة ومرحبة 🌟 #أجواء_مريحة',
        en: 'Warm and welcoming atmosphere 🌟 #CozyAtmosphere'
      },
      likes: 89,
      comments: 12,
      timestamp: '4h',
      type: 'image'
    },
    {
      id: 'ig_3',
      src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
      caption: {
        fr: 'Nouveau latte art créé par notre barista talentueux ✨',
        ar: 'فن لاتيه جديد من صنع باريستا موهوب ✨',
        en: 'New latte art created by our talented barista ✨'
      },
      likes: 156,
      comments: 31,
      timestamp: '6h',
      type: 'image'
    },
    {
      id: 'ig_4',
      src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=400&fit=crop',
      caption: {
        fr: 'Pâtisseries fraîches du matin 🥐 #FreshPastries',
        ar: 'معجنات طازجة صباحية 🥐 #معجنات_طازجة',
        en: 'Fresh morning pastries 🥐 #FreshPastries'
      },
      likes: 203,
      comments: 45,
      timestamp: '8h',
      type: 'image'
    },
    {
      id: 'ig_5',
      src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=400&h=400&fit=crop',
      caption: {
        fr: 'Moments de détente entre amis ☕️👥 #FriendsTime',
        ar: 'لحظات استرخاء مع الأصدقاء ☕️👥 #وقت_الأصدقاء',
        en: 'Relaxing moments with friends ☕️👥 #FriendsTime'
      },
      likes: 174,
      comments: 28,
      timestamp: '12h',
      type: 'image'
    },
    {
      id: 'ig_6',
      src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=400&fit=crop',
      caption: {
        fr: 'Vue magnifique depuis notre terrasse 🌅 #TangerView',
        ar: 'منظر رائع من شرفتنا 🌅 #منظر_طنجة',
        en: 'Beautiful view from our terrace 🌅 #TangerView'
      },
      likes: 298,
      comments: 67,
      timestamp: '1d',
      type: 'image'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadPosts = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPosts(mockInstagramPosts);
      setIsLoading(false);
    };

    loadPosts();
  }, []);

  const handlePostClick = (post) => {
    window.open(`https://instagram.com/p/${post?.id}`, '_blank');
  };

  const handleFollowClick = () => {
    window.open('https://instagram.com/caferahiq', '_blank');
  };

  if (isLoading) {
    return (
      <div className="bg-card rounded-2xl p-6 shadow-warm-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-muted rounded-full animate-pulse" />
            <div>
              <div className="w-24 h-4 bg-muted rounded animate-pulse mb-1" />
              <div className="w-16 h-3 bg-muted rounded animate-pulse" />
            </div>
          </div>
          <div className="w-20 h-8 bg-muted rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[...Array(6)]?.map((_, index) => (
            <div key={index} className="aspect-square bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-card rounded-2xl p-6 shadow-warm-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 rounded-full p-0.5">
            <div className="w-full h-full bg-card rounded-full flex items-center justify-center">
              <Icon name="Instagram" size={20} className="text-pink-500" />
            </div>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-card-foreground">
              @caferahiq
            </h3>
            <p className="text-sm text-text-secondary font-caption">
              {currentLanguage === 'fr' ? 'Suivez-nous sur Instagram' :
               currentLanguage === 'ar'? 'تابعونا على إنستغرام' : 'Follow us on Instagram'}
            </p>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          onClick={handleFollowClick}
        >
          {currentLanguage === 'fr' ? 'Suivre' :
           currentLanguage === 'ar'? 'متابعة' : 'Follow'}
        </Button>
      </div>
      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {posts?.map((post, index) => (
          <motion.div
            key={post?.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="relative aspect-square group cursor-pointer overflow-hidden rounded-lg"
            onClick={() => handlePostClick(post)}
          >
            <Image
              src={post?.src}
              alt={post?.caption?.[currentLanguage]}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex items-center space-x-4 text-white">
                <div className="flex items-center space-x-1">
                  <Icon name="Heart" size={16} />
                  <span className="text-sm font-medium">{post?.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MessageCircle" size={16} />
                  <span className="text-sm font-medium">{post?.comments}</span>
                </div>
              </div>
            </div>

            {/* Post Type Indicator */}
            {post?.type === 'video' && (
              <div className="absolute top-2 right-2">
                <Icon name="Play" size={16} className="text-white drop-shadow-lg" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
      {/* View More Button */}
      <Button
        variant="ghost"
        fullWidth
        iconName="ExternalLink"
        iconPosition="right"
        onClick={handleFollowClick}
        className="text-text-secondary hover:text-primary"
      >
        {currentLanguage === 'fr' ? 'Voir plus sur Instagram' :
         currentLanguage === 'ar'? 'شاهد المزيد على إنستغرام' : 'View more on Instagram'}
      </Button>
    </motion.div>
  );
};

export default InstagramFeed;