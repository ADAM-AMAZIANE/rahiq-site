import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import FounderStory from './components/FounderStory';
import Timeline from './components/Timeline';
import TeamSection from './components/TeamSection';
import ValuesSection from './components/ValuesSection';
import CommunityImpact from './components/CommunityImpact';

const AboutUsStory = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Notre Histoire - Café Rahiq | L'âme de Tangier</title>
        <meta 
          name="description" 
          content="Découvrez l'histoire passionnante de Café Rahiq, né de l'amour pour Tangier et la culture du café. Rencontrez notre équipe et nos valeurs depuis 2018." 
        />
        <meta name="keywords" content="café tangier, histoire café, fondateurs, équipe, valeurs, communauté, durabilité" />
        <meta property="og:title" content="Notre Histoire - Café Rahiq" />
        <meta property="og:description" content="L'histoire passionnante de Café Rahiq et son impact sur la communauté de Tangier" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about-us-story" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20">
          <HeroSection />
          <FounderStory />
          <Timeline />
          <ValuesSection />
          <TeamSection />
          <CommunityImpact />
        </main>

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div>
                <h3 className="font-heading text-xl font-bold mb-4">Café Rahiq</h3>
                <p className="font-body text-sm opacity-90 mb-2">
                  Rue de la Liberté, Tangier 90000
                </p>
                <p className="font-body text-sm opacity-90 mb-2">
                  +212 539 123 456
                </p>
                <p className="font-body text-sm opacity-90">
                  contact@caferahiq.ma
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-heading text-lg font-bold mb-4">Liens Rapides</h4>
                <div className="space-y-2">
                  <a href="/interactive-menu" className="block font-body text-sm opacity-90 hover:opacity-100 transition-opacity">
                    Notre Menu
                  </a>
                  <a href="/photo-gallery" className="block font-body text-sm opacity-90 hover:opacity-100 transition-opacity">
                    Galerie Photos
                  </a>
                  <a href="/customer-reviews" className="block font-body text-sm opacity-90 hover:opacity-100 transition-opacity">
                    Avis Clients
                  </a>
                  <a href="/location-contact" className="block font-body text-sm opacity-90 hover:opacity-100 transition-opacity">
                    Contact
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="font-heading text-lg font-bold mb-4">Suivez-nous</h4>
                <div className="flex space-x-4">
                  <a href="https://instagram.com/caferahiq" className="opacity-90 hover:opacity-100 transition-opacity">
                    Instagram
                  </a>
                  <a href="https://facebook.com/caferahiq" className="opacity-90 hover:opacity-100 transition-opacity">
                    Facebook
                  </a>
                  <a href="https://twitter.com/caferahiq" className="opacity-90 hover:opacity-100 transition-opacity">
                    Twitter
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
              <p className="font-body text-sm opacity-90">
                © {new Date()?.getFullYear()} Café Rahiq. Tous droits réservés.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default AboutUsStory;