import React from 'react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { siteData } from '../data/siteData';
import { ReviewWidget } from '../components/ReviewWidget';

export const Gallery: React.FC = () => {
  const images = [
    { src: "https://lh3.googleusercontent.com/d/14hAIectMZsdhxCefPRA73kAOrXXGzvEu", alt: "Window Cleaning Richmond" },
    { src: "https://jetswindows.com/wp-content/uploads/2023/10/pressure-washing-richmond-va.jpg", alt: "Power Washing Henrico" },
    { src: "https://jetswindows.com/wp-content/uploads/2023/10/gutter-cleaning-richmond-va.jpg", alt: "Gutter Cleaning Chesterfield" },
    { src: "https://jetswindows.com/wp-content/uploads/2023/10/house-washing-richmond-va.jpg", alt: "Soft Washing Midlothian" },
    { src: "https://jetswindows.com/wp-content/uploads/2023/10/aggregate-sealing-richmond-va.jpg", alt: "Aggregate Sealing Richmond" },
    { src: "https://jetswindows.com/wp-content/uploads/2023/10/skylight-cleaning-richmond-va.jpg", alt: "Skylight Cleaning Goochland" },
    { src: "https://lh3.googleusercontent.com/d/14hAIectMZsdhxCefPRA73kAOrXXGzvEu", alt: "Window Washing Short Pump" },
    { src: "https://jetswindows.com/wp-content/uploads/2023/10/pressure-washing-richmond-va.jpg", alt: "Pressure Washing Tuckahoe" },
  ];

  return (
    <>
      <SEO 
        title={`Gallery | Jet's Window Cleaning Richmond VA`}
        description="View our portfolio of professional window cleaning, power washing, and gutter cleaning projects across the Greater Richmond area."
      />
      
      {/* Hero Section */}
      <section className="relative bg-[#2B525F] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img 
            src={siteData.heroImage} 
            alt="Gallery Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Work Gallery</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Take a look at some of the sparkling results we've delivered for our clients throughout Richmond and surrounding counties.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-cream/10 relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-3xl shadow-lg aspect-[4/3] bg-gray-50"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B525F]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-bold text-lg">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
        </div>
      </section>

      <ReviewWidget />
    </>
  );
};
