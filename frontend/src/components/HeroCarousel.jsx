import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, FilePlus, Activity, ArrowRight } from 'lucide-react';

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      title: "Government Accident Compensation Portal",
      subtitle: "Securely submit, verify, and track accident compensation claims across India.",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
    },
    {
      title: "Direct Benefit Transfer Payouts",
      subtitle: "Relief funds are processed directly into nominees' verified bank accounts without middlemen.",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
    },
    {
      title: "Secure Document Cryptographic Encryption",
      subtitle: "Citizen identity assets are encrypted locally to guarantee absolute privacy and security.",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[480px] md:h-[600px] w-full overflow-hidden bg-slate-900 font-['Inter',sans-serif]">
      {slides.map((slide, idx) => (
        <div 
          key={idx}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${ idx === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'}`}
        >
          {/* Background Image with Dark Overlay for readability */}
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover opacity-60"
          />

          {/* Slide Content */}
          <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4 max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
              {slide.title}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl font-normal leading-relaxed opacity-90">
              {slide.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center">
              <Link to="/citizen/submit-claim">
                <button className="px-6 py-3 bg-[#1A73E8] hover:bg-[#1557B0] text-white font-medium text-sm rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-sm">
                  <FilePlus className="w-4 h-4" /> Submit Claim
                </button>
              </Link>
              <Link to="/track-claim">
                <button className="px-6 py-3 bg-white hover:bg-slate-50 text-[#1A73E8] border border-[#DADCE0] font-medium text-sm rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-sm">
                  <Activity className="w-4 h-4" /> Track Status
                </button>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Navigation Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30">
         {slides.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrent(idx)}
              className={`h-2 transition-all duration-300 rounded-full ${idx === current ? 'w-8 bg-[#1A73E8]' : 'w-2 bg-white/40 hover:bg-white/60'}`}
            />
         ))}
      </div>
    </div>
  );
}
