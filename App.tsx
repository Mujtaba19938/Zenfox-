import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProductCarousel from './components/ProductCarousel';
import Categories from './components/Categories';
import PremiumGrid from './components/PremiumGrid';
import PromoSection from './components/PromoSection';
import SocialFeed from './components/SocialFeed';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-green-900 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <ProductCarousel />
        <Categories />
        <PremiumGrid />
        <PromoSection />
        <SocialFeed />
      </main>
      <Footer />
    </div>
  );
}

export default App;