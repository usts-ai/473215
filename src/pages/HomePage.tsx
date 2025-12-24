import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import VideoUpload from '../components/VideoUpload';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <VideoUpload />
      <Pricing />
      <Footer />
    </div>
  );
};

export default HomePage;

