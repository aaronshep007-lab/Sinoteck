
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import ServicesGrid from './components/ServicesGrid';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import DynamicPage from './components/DynamicPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  // Smooth scroll to top on every page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderContent = () => {
    // Top-level custom view for Home
    if (currentPage === 'home') {
      return (
        <>
          <Hero />
          <Stats />
          <About />
          
          <section id="safety" className="py-24 bg-amber-600 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-900/10"></div>
            <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
              <h4 className="text-slate-900 font-display font-black text-4xl md:text-6xl uppercase italic mb-6 tracking-tighter">
                Safety First: <span className="underline decoration-slate-900/20 underline-offset-8">Target Zero</span>
              </h4>
              <p className="text-slate-900/80 font-bold max-w-3xl mx-auto text-xl mb-12 uppercase tracking-wide">
                At Sinotek, safety isn't a metric—it's our foundation. We empower every operator to halt work if a risk is detected.
              </p>
              <button 
                onClick={() => setCurrentPage('safety-overview')}
                className="inline-flex items-center space-x-4 bg-slate-900 text-white px-10 py-5 rounded-sm font-bold uppercase text-sm tracking-[0.2em] shadow-2xl hover:scale-105 transition-all transform active:scale-95"
              >
                <i className="fa-solid fa-shield-check text-amber-500"></i>
                <span>Our HSE Strategy</span>
              </button>
            </div>
          </section>

          <ServicesGrid />
          
          <section className="py-32 bg-slate-900 overflow-hidden relative">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
               <div className="grid grid-cols-12 h-full w-full">
                  {[...Array(144)].map((_, i) => (
                    <div key={i} className="border-[0.5px] border-white"></div>
                  ))}
               </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mb-20 relative z-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-amber-500 font-bold uppercase tracking-[0.4em] text-xs mb-4">Infrastructure Portfolio</h2>
                  <h3 className="text-5xl font-display font-black text-white uppercase italic tracking-tighter">Strategic Texas Assets</h3>
                </div>
                <button 
                  onClick={() => setCurrentPage('ops-overview')}
                  className="text-white font-bold uppercase tracking-widest text-xs border-b-2 border-amber-500 pb-2 hover:text-amber-500 transition-colors"
                >
                  View All Hubs
                </button>
              </div>
            </div>

            <div className="flex overflow-x-auto pb-16 gap-8 px-4 sm:px-12 no-scrollbar relative z-10">
              {[
                { id: 'ops-houston', img: 'https://images.unsplash.com/photo-1579349454174-88981665a396?auto=format&fit=crop&q=80&w=800', title: 'Houston Tank Farm', desc: 'Crude Hub A' },
                { id: 'ops-corpus', img: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=800', title: 'Marine Terminal', desc: 'Corpus Christi' },
                { id: 'ops-midland', img: 'https://images.unsplash.com/photo-1541339907198-e08756edd811?auto=format&fit=crop&q=80&w=800', title: 'Permian Gathering', desc: 'Midland Operations' },
                { id: 'ops-lab', img: 'https://images.unsplash.com/photo-1532187875605-1ef6c237bdc1?auto=format&fit=crop&q=80&w=800', title: 'Quality Assurance', desc: 'ASTM Laboratory' }
              ].map((asset, i) => (
                <div 
                  key={i} 
                  onClick={() => setCurrentPage(asset.id)} 
                  className="min-w-[320px] md:min-w-[450px] group cursor-pointer relative"
                >
                  <div className="relative overflow-hidden rounded-sm h-[350px] border border-white/5 shadow-2xl">
                    <img 
                      src={asset.img} 
                      alt={asset.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity"></div>
                    <div className="absolute bottom-8 left-8">
                      <h5 className="text-2xl font-display font-black text-white uppercase italic tracking-tight leading-none mb-2 transform group-hover:-translate-y-1 transition-transform">
                        {asset.title}
                      </h5>
                      <div className="flex items-center space-x-3">
                        <span className="h-px w-6 bg-amber-500"></span>
                        <p className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em]">{asset.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Contact />
        </>
      );
    }

    // Direct mapping for contact
    if (currentPage === 'contact') {
      return <Contact />;
    }

    // Dynamic Fallback for all other IDs in NAV_STRUCTURE
    return <DynamicPage pageId={currentPage} onNavigate={setCurrentPage} />;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-900">
      <Navbar onNavigate={setCurrentPage} activeId={currentPage} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
      <AIChat />
    </div>
  );
};

export default App;
