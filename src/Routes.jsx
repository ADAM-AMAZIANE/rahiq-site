import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import HomeLanding from './pages/home-landing';
import CustomerReviews from './pages/customer-reviews';
import LocationContact from './pages/location-contact';
import PhotoGallery from './pages/photo-gallery';
import AboutUsStory from './pages/about-us-story';
import InteractiveMenu from './pages/interactive-menu';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AboutUsStory />} />
        <Route path="/home-landing" element={<HomeLanding />} />
        <Route path="/customer-reviews" element={<CustomerReviews />} />
        <Route path="/location-contact" element={<LocationContact />} />
        <Route path="/photo-gallery" element={<PhotoGallery />} />
        <Route path="/about-us-story" element={<AboutUsStory />} />
        <Route path="/interactive-menu" element={<InteractiveMenu />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
