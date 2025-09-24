import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import ReviewStats from './components/ReviewStats';
import ReviewFilters from './components/ReviewFilters';
import FeaturedReviews from './components/FeaturedReviews';
import ReviewCard from './components/ReviewCard';
import SocialReviews from './components/SocialReviews';
import ReviewSubmission from './components/ReviewSubmission';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CustomerReviews = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [filters, setFilters] = useState({
    rating: 'all',
    visitType: 'all',
    sortBy: 'newest'
  });
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Mock data for reviews
  const mockStats = {
    totalReviews: 847,
    averageRating: 4.8,
    satisfaction: 96,
    ratingDistribution: [
      { stars: 5, count: 642, percentage: 76 },
      { stars: 4, count: 152, percentage: 18 },
      { stars: 3, count: 34, percentage: 4 },
      { stars: 2, count: 12, percentage: 1 },
      { stars: 1, count: 7, percentage: 1 }
    ]
  };

  const mockFeaturedReviews = [
    {
      id: 1,
      name: "Sophie Martin",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      location: "Paris, France",
      rating: 5,
      comment: `Café Rahiq est devenu mon endroit préféré à Tanger ! L'ambiance est parfaite pour travailler, le café est exceptionnel et le personnel est incroyablement accueillant. Je recommande vivement !`,
      highlights: ["Ambiance cosy", "Excellent café", "WiFi rapide", "Service parfait"],
      date: "2025-01-20",
      likes: 89,
      visitType: "Sur place",
      isVerified: true
    },
    {
      id: 2,
      name: "Ahmed Benali",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      location: "Tanger, Maroc",
      rating: 5,
      comment: `مقهى رائع في قلب طنجة! القهوة ممتازة والجو هادئ ومريح. المكان مثالي للعمل أو الاسترخاء مع الأصدقاء. الخدمة سريعة والأسعار معقولة جداً.`,
      highlights: ["قهوة ممتازة", "جو هادئ", "خدمة سريعة", "أسعار معقولة"],
      date: "2025-01-18",
      likes: 67,
      visitType: "Sur place",
      isVerified: true
    }
  ];

  const mockReviews = [
    {
      id: 3,
      name: "Emma Thompson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      location: "London, UK",
      rating: 5,
      comment: "Amazing coffee shop! Perfect for digital nomads. Great WiFi, comfortable seating, and the best cappuccino in Tangier. The staff speaks multiple languages which is very helpful.",
      date: "2025-01-15",
      likes: 42,
      visitType: "dine-in",
      isVerified: true,
      images: [
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop",
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&h=300&fit=crop"
      ]
    },
    {
      id: 4,
      name: "Youssef Alami",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      location: "Casablanca, Maroc",
      rating: 4,
      comment: "Très bon café avec une belle décoration moderne. Les pâtisseries sont délicieuses et le service est rapide. Seul bémol, il peut y avoir un peu d'attente aux heures de pointe.",
      date: "2025-01-12",
      likes: 28,
      visitType: "takeaway",
      isVerified: false
    },
    {
      id: 5,
      name: "Maria Rodriguez",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      location: "Madrid, Spain",
      rating: 5,
      comment: "¡Increíble experiencia! El café es excelente y el ambiente muy acogedor. Perfecto para trabajar o relajarse. El personal es muy amable y profesional.",
      date: "2025-01-10",
      likes: 35,
      visitType: "dine-in",
      isVerified: true,
      images: [
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=300&h=300&fit=crop"
      ]
    },
    {
      id: 6,
      name: "Omar Tazi",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      location: "Rabat, Maroc",
      rating: 4,
      comment: "مقهى جميل ومريح. القهوة لذيذة والحلويات طازجة. المكان نظيف والخدمة جيدة. أنصح بزيارته عند التواجد في طنجة.",
      date: "2025-01-08",
      likes: 19,
      visitType: "dine-in",
      isVerified: true
    },
    {
      id: 7,
      name: "Jennifer Smith",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
      location: "New York, USA",
      rating: 5,
      comment: "Best coffee experience in Tangier! The atmosphere is perfect, staff is friendly, and the coffee quality is outstanding. Will definitely come back!",
      date: "2025-01-05",
      likes: 51,
      visitType: "dine-in",
      isVerified: true,
      images: [
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop"
      ]
    },
    {
      id: 8,
      name: "Fatima Zahra",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      location: "Fès, Maroc",
      rating: 4,
      comment: "مقهى رائع بتصميم عصري. القهوة ممتازة والجو مناسب للدراسة والعمل. الأسعار مناسبة والموقع ممتاز في وسط المدينة.",
      date: "2025-01-03",
      likes: 24,
      visitType: "dine-in",
      isVerified: false
    }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    let filtered = [...mockReviews];

    // Filter by rating
    if (filters?.rating !== 'all') {
      filtered = filtered?.filter(review => review?.rating === parseInt(filters?.rating));
    }

    // Filter by visit type
    if (filters?.visitType !== 'all') {
      filtered = filtered?.filter(review => review?.visitType === filters?.visitType);
    }

    // Sort reviews
    filtered?.sort((a, b) => {
      switch (filters?.sortBy) {
        case 'newest':
          return new Date(b.date) - new Date(a.date);
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        case 'highest':
          return b?.rating - a?.rating;
        case 'lowest':
          return a?.rating - b?.rating;
        default:
          return 0;
      }
    });

    setFilteredReviews(filtered);
  }, [filters]);

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'reset') {
      setFilters({
        rating: 'all',
        visitType: 'all',
        sortBy: 'newest'
      });
    } else {
      setFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    }
  };

  const getPageTitle = () => {
    return {
      fr: 'Avis Clients',
      ar: 'تقييمات العملاء',
      en: 'Customer Reviews'
    }?.[currentLanguage];
  };

  const getPageSubtitle = () => {
    return {
      fr: 'Découvrez les expériences authentiques de nos clients satisfaits',
      ar: 'اكتشف التجارب الأصيلة لعملائنا الراضين',
      en: 'Discover authentic experiences from our satisfied customers'
    }?.[currentLanguage];
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="font-heading text-4xl lg:text-6xl font-bold text-foreground mb-6">
                {getPageTitle()}
              </h1>
              <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto mb-8">
                {getPageSubtitle()}
              </p>
              
              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button
                  variant="default"
                  size="lg"
                  iconName="PenTool"
                  iconPosition="left"
                  onClick={() => setShowSubmissionForm(true)}
                >
                  {currentLanguage === 'fr' ? 'Écrire un avis' : 
                   currentLanguage === 'ar' ? 'اكتب تقييماً' : 'Write a review'}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Star"
                  iconPosition="left"
                  onClick={() => document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {currentLanguage === 'fr' ? 'Voir tous les avis' : 
                   currentLanguage === 'ar' ? 'عرض جميع التقييمات' : 'View all reviews'}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <ReviewStats stats={mockStats} currentLanguage={currentLanguage} />
            </motion.div>
          </div>
        </section>

        {/* Featured Reviews */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <FeaturedReviews reviews={mockFeaturedReviews} currentLanguage={currentLanguage} />
            </motion.div>
          </div>
        </section>

        {/* Social Reviews */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <SocialReviews currentLanguage={currentLanguage} />
            </motion.div>
          </div>
        </section>

        {/* All Reviews Section */}
        <section id="reviews-section" className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                  {currentLanguage === 'fr' ? 'Tous les Avis' : 
                   currentLanguage === 'ar' ? 'جميع التقييمات' : 'All Reviews'}
                </h2>
                <p className="text-muted-foreground font-body">
                  {currentLanguage === 'fr' ? `${filteredReviews?.length} avis trouvés` : 
                   currentLanguage === 'ar' ? `تم العثور على ${filteredReviews?.length} تقييم` : 
                   `${filteredReviews?.length} reviews found`}
                </p>
              </div>

              {/* Filters */}
              <ReviewFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                currentLanguage={currentLanguage}
                isMobile={isMobile}
              />

              {/* Reviews Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredReviews?.map((review, index) => (
                  <motion.div
                    key={review?.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <ReviewCard review={review} currentLanguage={currentLanguage} />
                  </motion.div>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="ChevronDown"
                  iconPosition="right"
                >
                  {currentLanguage === 'fr' ? 'Charger plus d\'avis' : 
                   currentLanguage === 'ar' ? 'تحميل المزيد من التقييمات' : 'Load more reviews'}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Review Submission Form */}
        {showSubmissionForm && (
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-heading text-3xl font-bold text-foreground">
                    {currentLanguage === 'fr' ? 'Écrire un avis' : 
                     currentLanguage === 'ar' ? 'اكتب تقييماً' : 'Write a review'}
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="X"
                    onClick={() => setShowSubmissionForm(false)}
                  />
                </div>
                <ReviewSubmission currentLanguage={currentLanguage} />
              </motion.div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-primary to-accent text-primary-foreground">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Icon name="Heart" size={48} className="mx-auto mb-6 text-primary-foreground/80" />
              <h2 className="font-heading text-3xl font-bold mb-4">
                {currentLanguage === 'fr' ? 'Venez vivre l\'expérience Café Rahiq' : 
                 currentLanguage === 'ar'? 'تعال واختبر تجربة مقهى رحيق' : 'Come experience Café Rahiq'}
              </h2>
              <p className="text-xl mb-8 text-primary-foreground/90 font-body">
                {currentLanguage === 'fr' ? 'Rejoignez nos clients satisfaits et découvrez pourquoi nous sommes le café préféré de Tanger' : 
                 currentLanguage === 'ar'? 'انضم إلى عملائنا الراضين واكتشف لماذا نحن المقهى المفضل في طنجة' : 'Join our satisfied customers and discover why we are Tangier\'s favorite café'}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button
                  variant="secondary"
                  size="lg"
                  iconName="MapPin"
                  iconPosition="left"
                  onClick={() => window.location.href = '/location-contact'}
                >
                  {currentLanguage === 'fr' ? 'Nous trouver' : 
                   currentLanguage === 'ar' ? 'اعثر علينا' : 'Find us'}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Phone"
                  iconPosition="left"
                  className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  onClick={() => window.open('tel:+212-xxx-xxx-xxx', '_self')}
                >
                  {currentLanguage === 'fr' ? 'Réserver' : 
                   currentLanguage === 'ar' ? 'احجز' : 'Reserve'}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary-foreground" fill="currentColor">
                  <path d="M18.5 2h-13C4.67 2 4 2.67 4 3.5v17c0 .83.67 1.5 1.5 1.5h13c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5zM18 20H6V4h12v16zM8 6h8v2H8V6zm0 3h8v2H8V9zm0 3h5v2H8v-2z"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-card-foreground">Café Rahiq</h3>
            </div>
            <p className="text-muted-foreground font-body mb-6">
              {currentLanguage === 'fr' ? 'Votre café de confiance à Tanger' : 
               currentLanguage === 'ar'? 'مقهاك الموثوق في طنجة' : 'Your trusted café in Tangier'}
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <a href="https://instagram.com/caferahiq" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Icon name="Instagram" size={24} />
              </a>
              <a href="https://facebook.com/caferahiq" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Icon name="Facebook" size={24} />
              </a>
              <a href="https://twitter.com/caferahiq" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Icon name="Twitter" size={24} />
              </a>
            </div>
            <p className="text-sm text-muted-foreground font-caption">
              © {new Date()?.getFullYear()} Café Rahiq. 
              {currentLanguage === 'fr' ? ' Tous droits réservés.' : 
               currentLanguage === 'ar'? ' جميع الحقوق محفوظة.' : ' All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CustomerReviews;