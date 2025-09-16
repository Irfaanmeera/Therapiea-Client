'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Box } from '@mui/material';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroImages = [
    { src: "/hero/hero1.png", alt: "Built for Business, Designed to Perform" },
    { src: "/hero/hero2.jpg", alt: "Hero Image 2" }
  ];

  const handleSlideChange = (index: number) => {
    console.log('Changing slide to:', index);
    setCurrentSlide(index);
  };

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="relative w-full h-[85vh]">
      {/* Background Image/Video - Replace with your actual asset */}
       <Image
         src={heroImages[currentSlide].src}
         alt={heroImages[currentSlide].alt}
         fill
         className="object-cover "
       />

      {/* Black gradient overlay on left corner */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-80"></div>

      <div className="absolute inset-0 flex items-center justify-start p-6 ml-26">
        <div className="relative z-10 max-w-4xl text-white text-left ml-8">
          <h1 className="text-5xl md:text-5xl font-bold leading-relaxed mb-10">
            Built for Business. <br /> Designed to Perform.
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl leading-normal">
            From spas to gyms, our commercial saunas and plunges deliver unmatched durability, efficiency, and ROI.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start" >
            <button 
              className="px-8 py-3 text-white font-semibold rounded-lg shadow-md transition duration-300"
              style={{
                background: 'radial-gradient(120% 120% at 50% 80%, #4E4E4E 0%, #000000 25.74%, #000000 67.09%, #4E4E4E 85.1%, #000000 100%)'
              }}
            >
              EXPLORE PRODUCTS
            </button>
            <button className="px-8 py-3 border border-white text-white font-semibold rounded-lg shadow-md hover:bg-white hover:text-gray-900 transition duration-300">
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>

      {/* Slider Dots with Radio Button Style */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 24,
          right: 74,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          zIndex: 20,
        }}
      >
        {heroImages.map((_, index) => (
          <Box
            key={index}
            onClick={() => handleSlideChange(index)}
            sx={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: currentSlide === index ? 1 : 0.5,
              '&:hover': {
                opacity: 1,
                border: '2px solid rgba(255, 255, 255, 0.6)',
              },
            }}
          >
            {/* Inner circle */}
            <Box
              sx={{
                width: 18,
                height: 18,
                borderRadius: '50%',
                border: '1px solid white',
                backgroundColor: currentSlide === index ? 'white' : 'rgba(255, 255, 255, 0.5)',
                transition: 'all 0.3s ease',
              }}
            />
          </Box>
        ))}
      </Box>
    </div>
  );
}