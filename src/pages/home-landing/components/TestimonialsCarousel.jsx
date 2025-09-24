import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TestimonialsCarousel = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const sectionContent = {
    fr: {
      title: "Ce Que Disent Nos Clients",
      subtitle: "Découvrez les avis authentiques de notre communauté",
      viewAllButton: "Voir tous les avis"
    },
    ar: {
      title: "ما يقوله عملاؤنا",
      subtitle: "اكتشفوا آراء مجتمعنا الأصيلة",
      viewAllButton: "عرض جميع التقييمات"
    },
    en: {
      title: "What Our Customers Say",
      subtitle: "Discover authentic reviews from our community",
      viewAllButton: "View all reviews"
    }
  };

  const testimonials = [
    {
      id: 1,
      name: "Amina Benali",
      role: {
        fr: "Étudiante",
        ar: "طالبة",
        en: "Student"
      },
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      review: {
        fr: "Café Rahiq est devenu mon refuge quotidien ! L\'ambiance est parfaite pour étudier et le café est absolument délicieux. Le personnel est toujours souriant et accueillant.",
        ar: "أصبح مقهى رحيق ملاذي اليومي! الأجواء مثالية للدراسة والقهوة لذيذة جداً. الموظفون دائماً مبتسمون ومرحبون.",
        en: "Café Rahiq has become my daily refuge! The atmosphere is perfect for studying and the coffee is absolutely delicious. The staff is always smiling and welcoming."
      },
      date: "2025-01-15"
    },
    {
      id: 2,
      name: "Omar Tazi",
      role: {
        fr: "Entrepreneur",
        ar: "رجل أعمال",
        en: "Entrepreneur"
      },
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
      review: {
        fr: "Un endroit exceptionnel pour les réunions d\'affaires. Le service est impeccable et la qualité des boissons est remarquable. Je recommande vivement !",
        ar: "مكان استثنائي للاجتماعات التجارية. الخدمة لا تشوبها شائبة وجودة المشروبات رائعة. أنصح به بشدة!",
        en: "An exceptional place for business meetings. The service is impeccable and the quality of drinks is remarkable. I highly recommend it!"
      },
      date: "2025-01-10"
    },
    {
      id: 3,
      name: "Sarah Martinez",
      role: {
        fr: "Touriste",
        ar: "سائحة",
        en: "Tourist"
      },
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      rating: 5,
      review: {
        fr: "Quelle découverte merveilleuse lors de mon séjour à Tanger ! Le thé à la menthe est authentique et l\'atmosphère marocaine est magique. Un incontournable !",
        ar: "يا له من اكتشاف رائع أثناء إقامتي في طنجة! شاي النعناع أصيل والأجواء المغربية سحرية. لا يُفوت!",
        en: "What a wonderful discovery during my stay in Tangier! The mint tea is authentic and the Moroccan atmosphere is magical. A must-visit!"
      },
      date: "2025-01-08"
    },
    {
      id: 4,
      name: "Youssef Alami",
      role: {
        fr: "Architecte",
        ar: "مهندس معماري",
        en: "Architect"
      },
      avatar: "https://randomuser.me/api/portraits/men/38.jpg",
      rating: 4,
      review: {
        fr: "J'adore le design intérieur du café, c'est un parfait mélange entre modernité et tradition. Les pâtisseries sont délicieuses et fraîches.",
        ar: "أحب التصميم الداخلي للمقهى، إنه مزيج مثالي بين الحداثة والتقليد. الحلويات لذيذة وطازجة.",
        en: "I love the interior design of the café, it's a perfect blend of modernity and tradition. The pastries are delicious and fresh."
      },
      date: "2025-01-05"
    },
    {
      id: 5,
      name: "Fatima Zahra",
      role: {
        fr: "Professeure",
        ar: "أستاذة",
        en: "Teacher"
      },
      avatar: "https://randomuser.me/api/portraits/women/42.jpg",
      rating: 5,
      review: {
        fr: "Un lieu parfait pour se détendre après une longue journée de travail. L\'équipe est professionnelle et l\'ambiance est apaisante.",
        ar: "مكان مثالي للاسترخاء بعد يوم عمل طويل. الفريق محترف والأجواء مهدئة.",
        en: "A perfect place to relax after a long day of work. The team is professional and the atmosphere is soothing."
      },
      date: "2025-01-02"
    }
  ];

  const content = sectionContent?.[currentLanguage];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials?.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials?.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials?.length - 1 : prevIndex - 1
    );
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={`${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const currentTestimonial = testimonials?.[currentIndex];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/4 w-32 h-32 border border-primary rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border border-accent rounded-full animate-pulse" />
      </div>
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

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-warm-lg hover:shadow-warm-xl transition-all duration-300 hover:scale-110"
            aria-label="Previous testimonial"
          >
            <Icon name="ChevronLeft" size={24} />
          </button>

          <button
            onClick={nextTestimonial}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-warm-lg hover:shadow-warm-xl transition-all duration-300 hover:scale-110"
            aria-label="Next testimonial"
          >
            <Icon name="ChevronRight" size={24} />
          </button>

          {/* Testimonial Card */}
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-warm-lg min-h-[400px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full text-center"
              >
                {/* Avatar */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <Image
                      src={currentTestimonial?.avatar}
                      alt={currentTestimonial?.name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="Quote" size={16} className="text-primary-foreground" />
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center space-x-1 mb-6">
                  {renderStars(currentTestimonial?.rating)}
                </div>

                {/* Review Text */}
                <blockquote className="font-body text-lg md:text-xl text-text-secondary leading-relaxed mb-8 max-w-3xl mx-auto">
                  "{currentTestimonial?.review?.[currentLanguage]}"
                </blockquote>

                {/* Author Info */}
                <div className="space-y-2">
                  <h4 className="font-heading text-xl font-semibold text-primary">
                    {currentTestimonial?.name}
                  </h4>
                  <p className="font-body text-sm text-text-secondary">
                    {currentTestimonial?.role?.[currentLanguage]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-primary scale-125' :'bg-border hover:bg-primary/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Reviews Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            iconName="Star"
            iconPosition="left"
            className="text-lg px-8 py-4 border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105"
            onClick={() => window.location.href = '/customer-reviews'}
          >
            {content?.viewAllButton}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;