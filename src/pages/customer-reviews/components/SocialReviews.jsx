import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SocialReviews = ({ currentLanguage }) => {
  const [activeTab, setActiveTab] = useState('instagram');

  const socialReviews = {
    instagram: [
      {
        id: 1,
        username: '@sarah_foodie',
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
        caption: `Café parfait pour travailler ! Ambiance cosy, wifi rapide et le meilleur café de Tanger 🇲🇦 ☕️ #CafeRahiq #Tanger`,
        likes: 234,
        comments: 18,
        date: "2025-01-15"
      },
      {
        id: 2,
        username: "@ahmed_tangier",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=400&fit=crop",
        caption: `قهوة رائعة وخدمة ممتازة في قلب طنجة! المكان المثالي للقاء الأصدقاء ☕️ #مقهى_رحيق #طنجة`,
        likes: 189,
        comments: 12,
        date: "2025-01-12"
      }
    ],
    facebook: [
      {
        id: 1,
        name: "Marie Dubois",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        rating: 5,
        review: `Excellent café avec une atmosphère chaleureuse. Le personnel est très accueillant et les pâtisseries sont délicieuses. Je recommande vivement !`,
        date: "2025-01-10",
        likes: 45
      },
      {
        id: 2,
        name: "Omar Benali",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        rating: 5,
        review: `مقهى رائع في طنجة! القهوة ممتازة والجو هادئ ومريح. المكان مثالي للعمل أو الاسترخاء مع الأصدقاء.`,
        date: "2025-01-08",
        likes: 32
      }
    ],
    google: [
      {
        id: 1,
        name: "Jennifer Smith",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
        rating: 5,
        review: "Amazing coffee shop in Tangier! Great atmosphere, friendly staff, and excellent WiFi. Perfect spot for digital nomads.",
        date: "2025-01-14",
        helpful: 28
      },
      {
        id: 2,
        name: "Youssef Alami",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
        rating: 5,
        review: "Un des meilleurs cafés de Tanger. Ambiance moderne, service rapide et café de qualité. L'endroit idéal pour se détendre.",
        date: "2025-01-11",
        helpful: 19
      }
    ]
  };

  const tabs = [
    { id: 'instagram', name: 'Instagram', icon: 'Instagram', color: 'text-pink-500' },
    { id: 'facebook', name: 'Facebook', icon: 'Facebook', color: 'text-blue-600' },
    { id: 'google', name: 'Google', icon: 'Star', color: 'text-yellow-500' }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={14}
        className={`${
          index < rating 
            ? 'text-warning fill-current' : 'text-border'
        }`}
      />
    ));
  };

  const renderInstagramPost = (post) => (
    <div key={post.id} className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="p-4">
        <div className="flex items-center space-x-3 mb-3">
          <Image
            src={post.avatar}
            alt={post.username}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-medium text-card-foreground font-body">{post.username}</p>
            <p className="text-xs text-muted-foreground font-caption">
              {new Date(post.date).toLocaleDateString()}
            </p>
          </div>
          <Icon name="Instagram" size={20} className="text-pink-500 ml-auto" />
        </div>
      </div>
      
      <div className="aspect-square overflow-hidden">
        <Image
          src={post.image}
          alt="Instagram post"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-center space-x-4 mb-3">
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-red-500 transition-colors">
            <Icon name="Heart" size={20} />
            <span className="text-sm font-body">{post.likes}</span>
          </button>
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors">
            <Icon name="MessageCircle" size={20} />
            <span className="text-sm font-body">{post.comments}</span>
          </button>
        </div>
        <p className="text-sm text-card-foreground font-body leading-relaxed">
          {post.caption}
        </p>
      </div>
    </div>
  );

  const renderFacebookReview = (review) => (
    <div key={review.id} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start space-x-4">
        <Image
          src={review.avatar}
          alt={review.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-medium text-card-foreground font-body">{review.name}</h4>
              <div className="flex items-center space-x-1 mt-1">
                {renderStars(review.rating)}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Facebook" size={18} className="text-blue-600" />
              <span className="text-xs text-muted-foreground font-caption">
                {new Date(review.date).toLocaleDateString()}
              </span>
            </div>
          </div>
          <p className="text-card-foreground font-body mb-3 leading-relaxed">
            {review.review}
          </p>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-muted-foreground hover:text-blue-600 transition-colors">
              <Icon name="ThumbsUp" size={16} />
              <span className="text-sm font-body">{review.likes}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGoogleReview = (review) => (
    <div key={review.id} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start space-x-4">
        <Image
          src={review.avatar}
          alt={review.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-medium text-card-foreground font-body">{review.name}</h4>
              <div className="flex items-center space-x-1 mt-1">
                {renderStars(review.rating)}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={18} className="text-yellow-500" />
              <span className="text-xs text-muted-foreground font-caption">
                {new Date(review.date).toLocaleDateString()}
              </span>
            </div>
          </div>
          <p className="text-card-foreground font-body mb-3 leading-relaxed">
            {review.review}
          </p>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors">
              <Icon name="ThumbsUp" size={16} />
              <span className="text-sm font-body">
                {currentLanguage === 'fr' ? 'Utile' : 
                 currentLanguage === 'ar' ? 'مفيد' : 'Helpful'} ({review.helpful})
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
          {currentLanguage === 'fr' ? 'Avis sur les Réseaux Sociaux' : 
           currentLanguage === 'ar' ? 'تقييمات وسائل التواصل الاجتماعي' : 'Social Media Reviews'}
        </h2>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
          {currentLanguage === 'fr' ? 'Découvrez ce que nos clients partagent sur les réseaux sociaux' : 
           currentLanguage === 'ar'? 'اكتشف ما يشاركه عملاؤنا على وسائل التواصل الاجتماعي' : 'See what our customers are sharing on social media'}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-muted rounded-lg p-1 inline-flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium font-body transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab.icon} size={16} className={tab.color} />
              <span>{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activeTab === 'instagram' && socialReviews.instagram.map(renderInstagramPost)}
        {activeTab === 'facebook' && socialReviews.facebook.map(renderFacebookReview)}
        {activeTab === 'google' && socialReviews.google.map(renderGoogleReview)}
      </div>

      {/* View More Button */}
      <div className="text-center mt-8">
        <Button
          variant="outline"
          size="lg"
          iconName="ExternalLink"
          iconPosition="right"
          onClick={() => {
            const urls = {
              instagram: 'https://instagram.com/caferahiq',
              facebook: 'https://facebook.com/caferahiq',
              google: 'https://maps.google.com/caferahiq'
            };
            window.open(urls[activeTab], '_blank');
          }}
        >
          {currentLanguage === 'fr' ? `Voir plus sur ${tabs.find(t => t.id === activeTab)?.name}` : 
           currentLanguage === 'ar' ? `عرض المزيد على ${tabs.find(t => t.id === activeTab)?.name}` : 
           `View more on ${tabs.find(t => t.id === activeTab)?.name}`}
        </Button>
      </div>
    </div>
  );
};

export default SocialReviews;