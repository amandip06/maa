import Head from 'next/head';
import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import ScrollTop from '../components/ui/ScrollTop';

import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ProductsSection from '../components/sections/ProductsSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import GallerySection from '../components/sections/GallerySection';
import SpotlightSection from '../components/sections/SpotlightSection';
import BestSellersSection from '../components/sections/BestSellersSection';
import SpecialOffersSection from '../components/sections/SpecialOffersSection';
import StatsSection from '../components/sections/StatsSection';
import ReviewsSection from '../components/sections/ReviewsSection';
import HowItWorksSection from '../components/sections/HowItWorksSection';
import FAQSection from '../components/sections/FAQSection';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <Head>
        <title>Prince Home Made Cakes and Chocolates | Handmade with Love</title>
        <meta
          name="description"
          content="Premium handmade cakes and artisan chocolates by Arpita Singh. Custom cakes, celebration specials, and handcrafted chocolates in Haldia, West Bengal."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <WhyChooseSection />
        <SpotlightSection />
        <GallerySection />
        <BestSellersSection />
        <SpecialOffersSection />
        <StatsSection />
        <ReviewsSection />
        <HowItWorksSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
      <ScrollTop />
    </>
  );
}
