import React from 'react';
import heroImage from '@/assets/hero-travel.jpg';

const HeroSection: React.FC = () => {
  return (
    <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img 
            src="/lovable-uploads/41c0a3f8-efb6-4ffd-9e2f-67218421a869.png" 
            alt="OSHTRIP Logo" 
            className="w-32 h-32 md:w-40 md:h-40 animate-float"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
          <span className="block bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
            OSHTRIP
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 font-light animate-slide-up">
          Your AI Travel Buddy for perfect itineraries,
          <br className="hidden md:block" />
          personalized recommendations, and budget optimization
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in">
          <div className="flex items-center gap-2 text-white/80">
            <div className="w-2 h-2 rounded-full bg-primary-glow animate-pulse"></div>
            <span className="text-sm">AI-Powered Planning</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <div className="w-2 h-2 rounded-full bg-secondary-glow animate-pulse"></div>
            <span className="text-sm">Personalized Recommendations</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <div className="w-2 h-2 rounded-full bg-primary-glow animate-pulse"></div>
            <span className="text-sm">Budget Optimization</span>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-3 h-3 rounded-full bg-white/20 animate-float"></div>
      <div className="absolute top-40 right-20 w-2 h-2 rounded-full bg-primary-glow/50 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-1/4 w-4 h-4 rounded-full bg-secondary-glow/30 animate-float" style={{ animationDelay: '2s' }}></div>
    </div>
  );
};

export default HeroSection;