import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import CategoryTabs from './components/CategoryTabs';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import MenuGrid from './components/MenuGrid';
import Button from '../../components/ui/Button';


const InteractiveMenu = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [activeCategory, setActiveCategory] = useState('beverages');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(new Set());
  
  const [filters, setFilters] = useState({
    dietary: [],
    priceRange: [],
    popularity: []
  });

  // Mock menu data
  const menuData = [
    {
      id: 1,
      name: {
        fr: "Café Espresso Traditionnel",
        ar: "قهوة إسبريسو تقليدية",
        en: "Traditional Espresso Coffee"
      },
      subtitle: {
        fr: "Grains arabica premium",
        ar: "حبوب أرابيكا فاخرة",
        en: "Premium arabica beans"
      },
      description: {
        fr: "Un espresso riche et corsé préparé avec nos grains arabica soigneusement sélectionnés, torréfiés à la perfection pour révéler des arômes intenses et une crème dorée.",
        ar: "إسبريسو غني ومكثف محضر من حبوب الأرابيكا المختارة بعناية، محمصة بالكمال لإظهار النكهات المكثفة والكريمة الذهبية.",
        en: "A rich and full-bodied espresso prepared with our carefully selected arabica beans, roasted to perfection to reveal intense aromas and golden crema."
      },
      ingredients: {
        fr: "Grains arabica 100%, eau filtrée",
        ar: "حبوب أرابيكا 100%، ماء مفلتر",
        en: "100% arabica beans, filtered water"
      },
      price: 25,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop",
      category: "beverages",
      dietary: ["organic"],
      featured: true,
      isNew: false,
      rating: 4.8,
      reviewCount: 156,
      prepTime: 3,
      spiceLevel: 0
    },
    {
      id: 2,
      name: {
        fr: "Cappuccino Artisanal",
        ar: "كابتشينو حرفي",
        en: "Artisan Cappuccino"
      },
      subtitle: {
        fr: "Mousse de lait veloutée",
        ar: "رغوة حليب ناعمة",
        en: "Velvety milk foam"
      },
      description: {
        fr: "L'équilibre parfait entre espresso intense et mousse de lait crémeuse, décoré avec art latte par nos baristas expérimentés.",
        ar: "التوازن المثالي بين الإسبريسو المكثف ورغوة الحليب الكريمية، مزين بفن اللاتيه من قبل باريستا ذوي خبرة.",
        en: "The perfect balance between intense espresso and creamy milk foam, decorated with latte art by our experienced baristas."
      },
      ingredients: {
        fr: "Espresso, lait entier, mousse de lait",
        ar: "إسبريسو، حليب كامل الدسم، رغوة حليب",
        en: "Espresso, whole milk, milk foam"
      },
      price: 35,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
      category: "beverages",
      dietary: ["vegetarian"],
      featured: false,
      isNew: false,
      rating: 4.7,
      reviewCount: 203,
      prepTime: 5,
      spiceLevel: 0
    },
    {
      id: 3,
      name: {
        fr: "Thé à la Menthe Marocain",
        ar: "أتاي بالنعناع المغربي",
        en: "Moroccan Mint Tea"
      },
      subtitle: {
        fr: "Recette traditionnelle",
        ar: "وصفة تقليدية",
        en: "Traditional recipe"
      },
      description: {
        fr: "Thé vert gunpowder infusé avec de la menthe fraîche et sucré au sucre blanc, servi dans un verre traditionnel selon la coutume marocaine.",
        ar: "شاي أخضر بارود منقوع بالنعناع الطازج ومحلى بالسكر الأبيض، يُقدم في كأس تقليدي حسب العادة المغربية.",
        en: "Gunpowder green tea infused with fresh mint and sweetened with white sugar, served in a traditional glass according to Moroccan custom."
      },
      ingredients: {
        fr: "Thé vert, menthe fraîche, sucre blanc",
        ar: "شاي أخضر، نعناع طازج، سكر أبيض",
        en: "Green tea, fresh mint, white sugar"
      },
      price: 20,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
      category: "beverages",
      dietary: ["vegan", "organic"],
      featured: true,
      isNew: false,
      rating: 4.9,
      reviewCount: 89,
      prepTime: 7,
      spiceLevel: 0
    },
    {
      id: 4,
      name: {
        fr: "Croissant Beurre Artisanal",
        ar: "كرواسان بالزبدة حرفي",
        en: "Artisan Butter Croissant"
      },
      subtitle: {
        fr: "Pâte feuilletée maison",
        ar: "عجينة مورقة منزلية",
        en: "Homemade puff pastry"
      },
      description: {
        fr: "Croissant doré et croustillant préparé avec du beurre français AOP, pâte feuilletée travaillée à la main selon la tradition boulangère.",
        ar: "كرواسان ذهبي ومقرمش محضر بالزبدة الفرنسية المحمية، عجينة مورقة معمولة باليد حسب التقليد الخباز.",
        en: "Golden and crispy croissant prepared with French AOP butter, hand-worked puff pastry according to bakery tradition."
      },
      ingredients: {
        fr: "Farine, beurre AOP, œufs, lait, levure",
        ar: "دقيق، زبدة محمية، بيض، حليب، خميرة",
        en: "Flour, AOP butter, eggs, milk, yeast"
      },
      price: 15,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1555507036-ab794f4afe5c?w=400&h=300&fit=crop",
      category: "food",
      dietary: ["vegetarian"],
      featured: false,
      isNew: false,
      rating: 4.6,
      reviewCount: 124,
      prepTime: 2,
      spiceLevel: 0
    },
    {
      id: 5,
      name: {
        fr: "Tajine Poulet aux Olives",
        ar: "طاجين دجاج بالزيتون",
        en: "Chicken Tagine with Olives"
      },
      subtitle: {
        fr: "Spécialité marocaine",
        ar: "تخصص مغربي",
        en: "Moroccan specialty"
      },
      description: {
        fr: "Tajine traditionnel mijoté avec du poulet fermier, olives vertes, citrons confits et un mélange d'épices authentiques, cuit lentement dans un plat en terre cuite.",
        ar: "طاجين تقليدي مطبوخ بالدجاج البلدي، زيتون أخضر، حامض مملح ومزيج من التوابل الأصيلة، مطبوخ ببطء في إناء فخاري.",
        en: "Traditional tagine simmered with free-range chicken, green olives, preserved lemons and a blend of authentic spices, slow-cooked in an earthenware dish."
      },
      ingredients: {
        fr: "Poulet, olives vertes, citrons confits, gingembre, safran, coriandre",
        ar: "دجاج، زيتون أخضر، حامض مملح، زنجبيل، زعفران، كزبرة",
        en: "Chicken, green olives, preserved lemons, ginger, saffron, coriander"
      },
      price: 85,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
      category: "food",
      dietary: ["glutenFree"],
      featured: true,
      isNew: false,
      rating: 4.8,
      reviewCount: 67,
      prepTime: 45,
      spiceLevel: 2
    },
    {
      id: 6,
      name: {
        fr: "Baklava aux Amandes",
        ar: "بقلاوة باللوز",
        en: "Almond Baklava"
      },
      subtitle: {
        fr: "Pâtisserie orientale",
        ar: "حلويات شرقية",
        en: "Oriental pastry"
      },
      description: {
        fr: "Délicate pâtisserie feuilletée aux amandes grillées et miel d'acacia, préparée selon une recette familiale transmise de génération en génération.",
        ar: "حلوى مورقة رقيقة باللوز المحمص وعسل الأكاسيا، محضرة حسب وصفة عائلية متوارثة عبر الأجيال.",
        en: "Delicate flaky pastry with roasted almonds and acacia honey, prepared according to a family recipe passed down through generations."
      },
      ingredients: {
        fr: "Pâte filo, amandes, miel, beurre, cannelle",
        ar: "عجينة فيلو، لوز، عسل، زبدة، قرفة",
        en: "Filo pastry, almonds, honey, butter, cinnamon"
      },
      price: 30,
      originalPrice: 35,
      image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop",
      category: "desserts",
      dietary: ["vegetarian"],
      featured: false,
      isNew: true,
      rating: 4.7,
      reviewCount: 45,
      prepTime: 5,
      spiceLevel: 0
    },
    {
      id: 7,
      name: {
        fr: "Smoothie Bowl Açaï",
        ar: "سموذي بول أساي",
        en: "Açaï Smoothie Bowl"
      },
      subtitle: {
        fr: "Superfruits antioxydants",
        ar: "فواكه فائقة مضادة للأكسدة",
        en: "Antioxidant superfruits"
      },
      description: {
        fr: "Bowl énergisant à base d'açaï, banane et fruits rouges, garni de granola maison, noix de coco râpée et graines de chia pour un petit-déjeuner sain et gourmand.",
        ar: "وعاء منشط من الأساي والموز والفواكه الحمراء، مزين بالجرانولا المنزلية وجوز الهند المبشور وبذور الشيا لإفطار صحي ولذيذ.",
        en: "Energizing bowl made with açaï, banana and red berries, topped with homemade granola, shredded coconut and chia seeds for a healthy and delicious breakfast."
      },
      ingredients: {
        fr: "Açaï, banane, myrtilles, granola, coco, chia",
        ar: "أساي، موز، توت أزرق، جرانولا، جوز هند، شيا",
        en: "Açaï, banana, blueberries, granola, coconut, chia"
      },
      price: 45,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop",
      category: "specialties",
      dietary: ["vegan", "glutenFree", "organic"],
      featured: false,
      isNew: true,
      rating: 4.5,
      reviewCount: 32,
      prepTime: 8,
      spiceLevel: 0
    },
    {
      id: 8,
      name: {
        fr: "Latte Glacé Vanille",
        ar: "لاتيه مثلج بالفانيليا",
        en: "Iced Vanilla Latte"
      },
      subtitle: {
        fr: "Rafraîchissant et crémeux",
        ar: "منعش وكريمي",
        en: "Refreshing and creamy"
      },
      description: {
        fr: "Café glacé onctueux mélangé à du lait froid et sirop de vanille naturelle, servi avec des glaçons et une touche de crème fouettée.",
        ar: "قهوة مثلجة ناعمة مخلوطة بالحليب البارد وشراب الفانيليا الطبيعية، تُقدم مع مكعبات الثلج ولمسة من الكريمة المخفوقة.",
        en: "Smooth iced coffee mixed with cold milk and natural vanilla syrup, served with ice cubes and a touch of whipped cream."
      },
      ingredients: {
        fr: "Espresso, lait froid, sirop vanille, glace, crème",
        ar: "إسبريسو، حليب بارد، شراب فانيليا، ثلج، كريمة",
        en: "Espresso, cold milk, vanilla syrup, ice, cream"
      },
      price: 40,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
      category: "beverages",
      dietary: ["vegetarian"],
      featured: false,
      isNew: false,
      rating: 4.4,
      reviewCount: 78,
      prepTime: 4,
      spiceLevel: 0
    }
  ];

  const categories = [
    {
      id: 'beverages',
      name: {
        fr: 'Boissons',
        ar: 'المشروبات',
        en: 'Beverages'
      },
      count: menuData?.filter(item => item?.category === 'beverages')?.length
    },
    {
      id: 'food',
      name: {
        fr: 'Plats',
        ar: 'الأطباق',
        en: 'Food'
      },
      count: menuData?.filter(item => item?.category === 'food')?.length
    },
    {
      id: 'desserts',
      name: {
        fr: 'Desserts',
        ar: 'الحلويات',
        en: 'Desserts'
      },
      count: menuData?.filter(item => item?.category === 'desserts')?.length
    },
    {
      id: 'specialties',
      name: {
        fr: 'Spécialités',
        ar: 'التخصصات',
        en: 'Specialties'
      },
      count: menuData?.filter(item => item?.category === 'specialties')?.length
    }
  ];

  // Load language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('cafe-language') || 'fr';
    setCurrentLanguage(savedLanguage);
    
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Filter and search logic
  const filteredItems = useMemo(() => {
    let items = menuData?.filter(item => item?.category === activeCategory);

    // Apply search filter
    if (searchTerm) {
      items = items?.filter(item =>
        item?.name?.[currentLanguage]?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        item?.description?.[currentLanguage]?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        (item?.ingredients && item?.ingredients?.[currentLanguage]?.toLowerCase()?.includes(searchTerm?.toLowerCase()))
      );
    }

    // Apply dietary filters
    if (filters?.dietary?.length > 0) {
      items = items?.filter(item =>
        filters?.dietary?.some(diet => item?.dietary && item?.dietary?.includes(diet))
      );
    }

    // Apply price filters
    if (filters?.priceRange?.length > 0) {
      items = items?.filter(item => {
        return filters?.priceRange?.some(range => {
          switch (range) {
            case 'low':
              return item?.price < 50;
            case 'mid':
              return item?.price >= 50 && item?.price <= 100;
            case 'high':
              return item?.price > 100;
            default:
              return true;
          }
        });
      });
    }

    // Apply popularity filters
    if (filters?.popularity?.length > 0) {
      items = items?.filter(item => {
        return filters?.popularity?.some(pop => {
          switch (pop) {
            case 'popular':
              return item?.rating >= 4.5;
            case 'recommended':
              return item?.featured;
            case 'new':
              return item?.isNew;
            default:
              return true;
          }
        });
      });
    }

    return items;
  }, [activeCategory, searchTerm, filters, currentLanguage]);

  // Generate search suggestions
  const searchSuggestions = useMemo(() => {
    if (!searchTerm || searchTerm?.length < 2) return [];

    const suggestions = [];
    
    // Add matching items
    menuData?.forEach(item => {
      if (item?.name?.[currentLanguage]?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
          item?.description?.[currentLanguage]?.toLowerCase()?.includes(searchTerm?.toLowerCase())) {
        suggestions?.push({
          ...item,
          type: 'item',
          category: categories?.find(cat => cat?.id === item?.category)
        });
      }
    });

    // Add matching categories
    categories?.forEach(category => {
      if (category?.name?.[currentLanguage]?.toLowerCase()?.includes(searchTerm?.toLowerCase())) {
        suggestions?.push({
          ...category,
          type: 'category'
        });
      }
    });

    return suggestions?.slice(0, 8);
  }, [searchTerm, currentLanguage]);

  const handleFavoriteToggle = (itemId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites?.has(itemId)) {
        newFavorites?.delete(itemId);
      } else {
        newFavorites?.add(itemId);
      }
      return newFavorites;
    });
  };

  const handleShare = (item) => {
    // Mock share functionality
    console.log('Sharing item:', item?.name?.[currentLanguage]);
  };

  const handleSuggestionSelect = (suggestion) => {
    if (suggestion?.type === 'category') {
      setActiveCategory(suggestion?.id);
      setSearchTerm('');
    } else {
      setSearchTerm(suggestion?.name?.[currentLanguage]);
    }
  };

  const clearFilters = () => {
    setFilters({
      dietary: [],
      priceRange: [],
      popularity: []
    });
  };

  const pageLabels = {
    fr: {
      title: 'Menu Interactif',
      subtitle: 'Découvrez nos délicieuses créations',
      filterButton: 'Filtres',
      resultsCount: 'résultat(s)',
      clearSearch: 'Effacer la recherche'
    },
    ar: {
      title: 'القائمة التفاعلية',
      subtitle: 'اكتشف إبداعاتنا اللذيذة',
      filterButton: 'المرشحات',
      resultsCount: 'نتيجة',
      clearSearch: 'مسح البحث'
    },
    en: {
      title: 'Interactive Menu',
      subtitle: 'Discover our delicious creations',
      filterButton: 'Filters',
      resultsCount: 'result(s)',
      clearSearch: 'Clear search'
    }
  };

  const labels = pageLabels?.[currentLanguage];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-4">
                {labels?.title}
              </h1>
              <p className="text-xl text-text-secondary font-body max-w-2xl mx-auto">
                {labels?.subtitle}
              </p>
            </motion.div>

            {/* Search and Filter Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8"
            >
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                suggestions={searchSuggestions}
                onSuggestionSelect={handleSuggestionSelect}
                currentLanguage={currentLanguage}
              />

              <div className="flex items-center space-x-4">
                {searchTerm && (
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="X"
                    iconPosition="left"
                    onClick={() => setSearchTerm('')}
                  >
                    {labels?.clearSearch}
                  </Button>
                )}
                
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Filter"
                  iconPosition="left"
                  onClick={() => setIsFilterOpen(true)}
                  className="lg:hidden"
                >
                  {labels?.filterButton}
                </Button>

                <div className="text-sm text-text-secondary font-body">
                  {filteredItems?.length} {labels?.resultsCount}
                </div>
              </div>
            </motion.div>

            {/* Category Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <CategoryTabs
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                currentLanguage={currentLanguage}
              />
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex gap-8">
              {/* Sidebar Filter */}
              <FilterSidebar
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                filters={filters}
                onFilterChange={setFilters}
                onClearFilters={clearFilters}
                currentLanguage={currentLanguage}
              />

              {/* Menu Grid */}
              <div className="flex-1">
                <MenuGrid
                  items={filteredItems?.map(item => ({
                    ...item,
                    isFavorite: favorites?.has(item?.id)
                  }))}
                  loading={loading}
                  currentLanguage={currentLanguage}
                  onFavoriteToggle={handleFavoriteToggle}
                  onShare={handleShare}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default InteractiveMenu;