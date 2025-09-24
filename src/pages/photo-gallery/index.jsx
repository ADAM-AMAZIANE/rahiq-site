import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ImageCard from './components/ImageCard';
import CategoryFilter from './components/CategoryFilter';
import ImageLightbox from './components/ImageLightbox';
import InstagramFeed from './components/InstagramFeed';
import PhotoSubmission from './components/PhotoSubmission';

const PhotoGallery = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredImages, setFilteredImages] = useState([]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('date');

  // Mock gallery images data
  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=800&fit=crop',
      title: {
        fr: 'Intérieur chaleureux du café',
        ar: 'الداخل الدافئ للمقهى',
        en: 'Cozy café interior'
      },
      description: {
        fr: 'Notre espace principal avec une décoration moderne et chaleureuse, parfait pour se détendre entre amis.',
        ar: 'مساحتنا الرئيسية بديكور عصري ودافئ، مثالية للاسترخاء مع الأصدقاء.',
        en: 'Our main space with modern and warm decoration, perfect for relaxing with friends.'
      },
      category: 'interior',
      date: '2024-09-20',
      height: 320
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop',
      title: {
        fr: 'Café signature Rahiq',
        ar: 'قهوة رحيق المميزة',
        en: 'Signature Rahiq coffee'
      },
      description: {
        fr: 'Notre mélange signature préparé avec des grains sélectionnés et torréfiés à la perfection.',
        ar: 'خليطنا المميز المحضر من حبوب مختارة ومحمصة بإتقان.',
        en: 'Our signature blend prepared with selected beans and roasted to perfection.'
      },
      category: 'beverages',
      date: '2024-09-19',
      height: 280
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=700&fit=crop',
      title: {
        fr: 'Coin lecture paisible',
        ar: 'زاوية القراءة الهادئة',
        en: 'Peaceful reading corner'
      },
      description: {
        fr: 'Un espace tranquille dédié à la lecture et au travail, avec une lumière naturelle apaisante.',
        ar: 'مساحة هادئة مخصصة للقراءة والعمل، مع إضاءة طبيعية مهدئة.',
        en: 'A quiet space dedicated to reading and work, with soothing natural light.'
      },
      category: 'interior',
      date: '2024-09-18',
      height: 350
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&h=600&fit=crop',
      title: {
        fr: 'Pâtisseries artisanales',
        ar: 'معجنات حرفية',
        en: 'Artisanal pastries'
      },
      description: {
        fr: 'Nos pâtisseries fraîches préparées chaque matin par notre chef pâtissier.',
        ar: 'معجناتنا الطازجة المحضرة كل صباح من قبل شيف الحلويات لدينا.',
        en: 'Our fresh pastries prepared every morning by our pastry chef.'
      },
      category: 'food',
      date: '2024-09-17',
      height: 300
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&h=800&fit=crop',
      title: {
        fr: 'Moments entre amis',
        ar: 'لحظات مع الأصدقاء',
        en: 'Moments with friends'
      },
      description: {
        fr: 'Nos clients profitent de moments précieux dans notre atmosphère conviviale.',
        ar: 'عملاؤنا يستمتعون بلحظات ثمينة في أجوائنا الودية.',
        en: 'Our customers enjoy precious moments in our friendly atmosphere.'
      },
      category: 'customers',
      date: '2024-09-16',
      height: 380
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=600&fit=crop',
      title: {
        fr: 'Vue sur la terrasse',
        ar: 'إطلالة الشرفة',
        en: 'Terrace view'
      },
      description: {
        fr: 'Notre belle terrasse offre une vue imprenable sur les rues animées de Tanger.',
        ar: 'شرفتنا الجميلة توفر إطلالة خلابة على شوارع طنجة النابضة بالحياة.',
        en: 'Our beautiful terrace offers a stunning view of the lively streets of Tangier.'
      },
      category: 'interior',
      date: '2024-09-15',
      height: 290
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=700&fit=crop',
      title: {
        fr: 'Thé à la menthe traditionnel',
        ar: 'الشاي بالنعناع التقليدي',
        en: 'Traditional mint tea'
      },
      description: {
        fr: 'Le thé à la menthe marocain authentique, préparé selon la tradition ancestrale.',
        ar: 'الشاي المغربي الأصيل بالنعناع، محضر وفقاً للتقاليد الأصيلة.',
        en: 'Authentic Moroccan mint tea, prepared according to ancestral tradition.'
      },
      category: 'beverages',
      date: '2024-09-14',
      height: 340
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=600&fit=crop',
      title: {
        fr: 'Soirée événement spécial',
        ar: 'أمسية حدث خاص',
        en: 'Special event evening'
      },
      description: {
        fr: 'Une soirée musicale acoustique dans notre café, créant une ambiance magique.',
        ar: 'أمسية موسيقية صوتية في مقهانا، تخلق أجواءً سحرية.',
        en: 'An acoustic music evening in our café, creating a magical atmosphere.'
      },
      category: 'events',
      date: '2024-09-13',
      height: 310
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1497636577773-f1231844b336?w=600&h=800&fit=crop',
      title: {
        fr: 'Brunch du weekend',
        ar: 'فطور متأخر نهاية الأسبوع',
        en: 'Weekend brunch'
      },
      description: {
        fr: 'Notre brunch spécial du weekend avec des plats frais et savoureux.',
        ar: 'فطورنا المتأخر الخاص لنهاية الأسبوع مع أطباق طازجة ولذيذة.',
        en: 'Our special weekend brunch with fresh and delicious dishes.'
      },
      category: 'food',
      date: '2024-09-12',
      height: 360
    },
    {
      id: 10,
      src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=600&fit=crop',
      title: {
        fr: 'Latte art créatif',
        ar: 'فن اللاتيه الإبداعي',
        en: 'Creative latte art'
      },
      description: {
        fr: 'Nos baristas créent des œuvres d\'art dans chaque tasse de café.',
        ar: 'باريستا لدينا يبدعون أعمالاً فنية في كل كوب قهوة.',
        en: 'Our baristas create works of art in every cup of coffee.'
      },
      category: 'beverages',
      date: '2024-09-11',
      height: 280
    },
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&h=700&fit=crop',
      title: {
        fr: 'Espace de travail moderne',
        ar: 'مساحة عمل عصرية',
        en: 'Modern workspace'
      },
      description: {
        fr: 'Un environnement parfait pour les professionnels et les étudiants.',
        ar: 'بيئة مثالية للمهنيين والطلاب.',
        en: 'A perfect environment for professionals and students.'
      },
      category: 'interior',
      date: '2024-09-10',
      height: 330
    },
    {
      id: 12,
      src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop',
      title: {
        fr: 'Célébration d\'anniversaire',
        ar: 'احتفال عيد ميلاد',
        en: 'Birthday celebration'
      },
      description: {
        fr: 'Nos clients célèbrent leurs moments spéciaux dans notre café.',
        ar: 'عملاؤنا يحتفلون بلحظاتهم الخاصة في مقهانا.',
        en: 'Our customers celebrate their special moments in our café.'
      },
      category: 'events',
      date: '2024-09-09',
      height: 290
    }
  ];

  const categories = ['all', 'interior', 'food', 'beverages', 'events', 'customers'];

  // Load language from localStorage
  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Filter and sort images
  useEffect(() => {
    let filtered = activeCategory === 'all' 
      ? galleryImages 
      : galleryImages?.filter(img => img?.category === activeCategory);

    // Sort images
    if (sortBy === 'date') {
      filtered = filtered?.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'category') {
      filtered = filtered?.sort((a, b) => a?.category?.localeCompare(b?.category));
    }

    setFilteredImages(filtered);
    setIsLoading(false);
  }, [activeCategory, sortBy]);

  // Masonry layout calculation
  const createMasonryLayout = (images) => {
    const columns = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 3 : 2;
    const columnHeights = new Array(columns)?.fill(0);
    
    return images?.map((image, index) => {
      const shortestColumn = columnHeights?.indexOf(Math.min(...columnHeights));
      const top = columnHeights?.[shortestColumn];
      columnHeights[shortestColumn] += image?.height + 16; // 16px gap
      
      return {
        ...image,
        style: {
          position: 'absolute',
          left: `${(shortestColumn * 100) / columns}%`,
          top: `${top}px`,
          width: `calc(${100 / columns}% - 12px)`
        }
      };
    });
  };

  const handleImageClick = useCallback((image) => {
    const index = filteredImages?.findIndex(img => img?.id === image?.id);
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  }, [filteredImages]);

  const handleLightboxNext = useCallback(() => {
    setCurrentImageIndex(prev => 
      prev < filteredImages?.length - 1 ? prev + 1 : 0
    );
  }, [filteredImages?.length]);

  const handleLightboxPrev = useCallback(() => {
    setCurrentImageIndex(prev => 
      prev > 0 ? prev - 1 : filteredImages?.length - 1
    );
  }, [filteredImages?.length]);

  const masonryImages = createMasonryLayout(filteredImages);
  const maxHeight = Math.max(...masonryImages?.map(img => 
    parseInt(img?.style?.top) + img?.height
  ));

  const pageTitle = currentLanguage === 'fr' ? 'Galerie Photo - Café Rahiq' :
                   currentLanguage === 'ar'? 'معرض الصور - مقهى رحيق' : 'Photo Gallery - Café Rahiq';

  const pageDescription = currentLanguage === 'fr'? 'Découvrez l\'atmosphère unique du Café Rahiq à travers notre galerie photo. Intérieur chaleureux, délicieuses boissons et moments précieux.' :
    currentLanguage === 'ar'? 'اكتشف الأجواء الفريدة لمقهى رحيق من خلال معرض الصور. ديكور دافئ ومشروبات لذيذة ولحظات ثمينة.': 'Discover the unique atmosphere of Café Rahiq through our photo gallery. Warm interior, delicious beverages and precious moments.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-12 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
                {currentLanguage === 'fr' ? 'Galerie Photo' :
                 currentLanguage === 'ar'? 'معرض الصور' : 'Photo Gallery'}
              </h1>
              <p className="font-body text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                {currentLanguage === 'fr' ? 'Plongez dans l\'univers visuel du Café Rahiq. Découvrez notre atmosphère chaleureuse, nos créations culinaires et les moments précieux partagés par nos clients.' :
                 currentLanguage === 'ar'? 'انغمس في العالم البصري لمقهى رحيق. اكتشف أجواءنا الدافئة وإبداعاتنا الطهوية واللحظات الثمينة التي يشاركها عملاؤنا.': 'Immerse yourself in the visual world of Café Rahiq. Discover our warm atmosphere, culinary creations and precious moments shared by our customers.'}
              </p>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-8"
            >
              {/* Category Filter */}
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                currentLanguage={currentLanguage}
              />

              {/* Sort Controls */}
              <div className="flex items-center space-x-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e?.target?.value)}
                  className="px-3 py-2 bg-card border border-border rounded-lg text-sm font-body focus:ring-2 focus:ring-ring focus:border-transparent"
                >
                  <option value="date">
                    {currentLanguage === 'fr' ? 'Par date' :
                     currentLanguage === 'ar'? 'حسب التاريخ' : 'By date'}
                  </option>
                  <option value="category">
                    {currentLanguage === 'fr' ? 'Par catégorie' :
                     currentLanguage === 'ar'? 'حسب الفئة' : 'By category'}
                  </option>
                </select>

                <PhotoSubmission currentLanguage={currentLanguage} />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[...Array(12)]?.map((_, index) => (
                  <div
                    key={index}
                    className="bg-muted rounded-xl animate-pulse"
                    style={{ height: `${Math.random() * 200 + 200}px` }}
                  />
                ))}
              </div>
            ) : (
              <div className="relative" style={{ height: `${maxHeight}px` }}>
                {masonryImages?.map((image, index) => (
                  <div key={image?.id} style={image?.style}>
                    <ImageCard
                      image={image}
                      onImageClick={handleImageClick}
                      index={index}
                      currentLanguage={currentLanguage}
                    />
                  </div>
                ))}
              </div>
            )}

            {filteredImages?.length === 0 && !isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <Icon name="ImageOff" size={64} className="text-text-secondary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                  {currentLanguage === 'fr' ? 'Aucune image trouvée' :
                   currentLanguage === 'ar'? 'لم يتم العثور على صور' : 'No images found'}
                </h3>
                <p className="font-body text-text-secondary">
                  {currentLanguage === 'fr' ? 'Essayez de changer la catégorie sélectionnée.' :
                   currentLanguage === 'ar'? 'جرب تغيير الفئة المحددة.' : 'Try changing the selected category.'}
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Instagram Feed Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
                {currentLanguage === 'fr' ? 'Suivez-nous sur Instagram' :
                 currentLanguage === 'ar'? 'تابعونا على إنستغرام' : 'Follow us on Instagram'}
              </h2>
              <p className="font-body text-lg text-text-secondary max-w-2xl mx-auto">
                {currentLanguage === 'fr' ? 'Découvrez nos dernières créations et l\'ambiance quotidienne du café sur notre compte Instagram.' :
                 currentLanguage === 'ar'? 'اكتشف إبداعاتنا الأخيرة وأجواء المقهى اليومية على حسابنا في إنستغرام.': 'Discover our latest creations and the daily atmosphere of the café on our Instagram account.'}
              </p>
            </motion.div>

            <div className="max-w-md mx-auto">
              <InstagramFeed currentLanguage={currentLanguage} />
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
                {currentLanguage === 'fr' ? 'Venez créer vos propres souvenirs' :
                 currentLanguage === 'ar'? 'تعال واصنع ذكرياتك الخاصة' : 'Come create your own memories'}
              </h2>
              <p className="font-body text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
                {currentLanguage === 'fr' ? 'Rejoignez-nous au Café Rahiq et vivez des moments inoubliables dans notre atmosphère unique.' :
                 currentLanguage === 'ar'? 'انضم إلينا في مقهى رحيق واعش لحظات لا تُنسى في أجوائنا الفريدة.': 'Join us at Café Rahiq and experience unforgettable moments in our unique atmosphere.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  onClick={() => window.open('tel:+212-xxx-xxx-xxx', '_self')}
                >
                  {currentLanguage === 'fr' ? 'Réserver une table' :
                   currentLanguage === 'ar'? 'احجز طاولة' : 'Reserve a table'}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="MapPin"
                  iconPosition="left"
                  onClick={() => window.open('https://maps.google.com/?q=Café+Rahiq+Tangier', '_blank')}
                >
                  {currentLanguage === 'fr' ? 'Nous trouver' :
                   currentLanguage === 'ar'? 'اعثر علينا' : 'Find us'}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Lightbox */}
        <ImageLightbox
          images={filteredImages}
          currentIndex={currentImageIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNext={handleLightboxNext}
          onPrev={handleLightboxPrev}
          currentLanguage={currentLanguage}
        />
      </div>
    </>
  );
};

export default PhotoGallery;