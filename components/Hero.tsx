
import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    title: "Strategic Energy Storage",
    subtitle: "Managing over 5.2 Million barrels of critical petroleum reserves across the Texas Gulf Coast.",
    image: "https://images.unsplash.com/photo-1541339907198-e08756edd811?auto=format&fit=crop&q=80&w=2070",
    tag: "Capacity Excellence"
  },
  {
    title: "Global Logistics Gateway",
    subtitle: "Deep-water marine terminals and direct pipeline interconnects to the Colonial and Magellan systems.",
    image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=2070",
    tag: "Corpus Christi Marine"
  },
  {
    title: "Precision Blending Hubs",
    subtitle: "State-of-the-art in-line blending and ASTM certified laboratory services for refined products.",
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=2070",
    tag: "Technical Superiority"
  }
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-slate-900">
      {SLIDES.map((slide, idx) => (
        <div 
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <div 
            className="absolute inset-0 z-0 scale-105"
            style={{
              backgroundImage: `url('${slide.image}')`,
              backgroundPosition: 'center',
              backgroundSize: 'cover'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/70 to-transparent"></div>
          </div>

          <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className={`max-w-3xl transition-all duration-700 transform ${idx === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="flex items-center space-x-2 mb-6">
                <span className="h-px w-12 bg-amber-500"></span>
                <span className="text-amber-500 font-bold uppercase tracking-[0.4em] text-xs">{slide.tag}</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-display font-black text-white mb-6 leading-none uppercase italic tracking-tighter">
                {slide.title.split(' ').map((word, i) => (
                  <span key={i} className={i % 2 !== 0 ? 'text-amber-500' : ''}>{word} </span>
                ))}
              </h1>
              <p className="text-lg md:text-2xl text-slate-300 mb-10 leading-relaxed font-light max-w-2xl">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <button className="bg-amber-600 hover:bg-amber-500 text-slate-900 px-12 py-5 rounded-sm font-bold text-sm uppercase tracking-[0.2em] transition-all shadow-2xl shadow-amber-900/30">
                  Explore Hubs
                </button>
                <button className="border-2 border-slate-500 hover:border-white text-white px-12 py-5 rounded-sm font-bold text-sm uppercase tracking-[0.2em] transition-all backdrop-blur-md">
                  Capabilities
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Controls */}
      <div className="absolute bottom-12 right-12 z-20 flex items-center space-x-4">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 border border-white/20 hover:bg-amber-500 hover:border-amber-500 hover:text-slate-900 text-white transition-all flex items-center justify-center rounded-sm"
        >
          <i className="fa-solid fa-chevron-left text-sm"></i>
        </button>
        <div className="flex space-x-2">
          {SLIDES.map((_, i) => (
            <div 
              key={i} 
              onClick={() => setCurrent(i)}
              className={`h-1 cursor-pointer transition-all duration-500 ${i === current ? 'w-12 bg-amber-500' : 'w-4 bg-white/20 hover:bg-white/40'}`}
            ></div>
          ))}
        </div>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 border border-white/20 hover:bg-amber-500 hover:border-amber-500 hover:text-slate-900 text-white transition-all flex items-center justify-center rounded-sm"
        >
          <i className="fa-solid fa-chevron-right text-sm"></i>
        </button>
      </div>

      <div className="absolute bottom-10 left-12 z-20 hidden lg:block">
        <div className="flex items-center space-x-4 text-[10px] font-bold text-white/40 uppercase tracking-[0.5em]">
          <span>SINOTEK INDUSTRIAL</span>
          <span className="h-px w-8 bg-white/20"></span>
          <span>TEXAS ASSET NETWORK</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
