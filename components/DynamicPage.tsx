
import React, { useMemo } from 'react';
import { PAGE_DATA, NAV_STRUCTURE } from '../constants';

interface DynamicPageProps {
  pageId: string;
  onNavigate: (id: string) => void;
}

const DynamicPage: React.FC<DynamicPageProps> = ({ pageId, onNavigate }) => {
  const data = PAGE_DATA[pageId];

  // Helper to find related links from the same category
  const relatedLinks = useMemo(() => {
    const category = pageId.split('-')[0];
    const navCategory = NAV_STRUCTURE.find(n => n.id.startsWith(category));
    return navCategory?.children?.filter(c => c.id !== pageId) || [];
  }, [pageId]);

  if (!data) {
    return (
      <div className="pt-32 pb-20 text-center bg-slate-50 min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display font-bold text-slate-900 uppercase italic mb-4">Under Development</h1>
        <p className="text-slate-500 max-w-md">The specific details for <span className="text-amber-600 font-bold">{pageId}</span> are currently being updated in our asset registry.</p>
        <button onClick={() => window.location.reload()} className="mt-8 bg-slate-900 text-white px-8 py-3 uppercase tracking-widest font-bold text-sm">Return Home</button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Header */}
      <section className="relative h-[65vh] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 scale-105"
          style={{
            backgroundImage: `url('${data.heroImage}')`,
            backgroundPosition: 'center',
            backgroundSize: 'cover'
          }}
        >
          <div className="absolute inset-0 bg-slate-900/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-2 mb-6">
              <span className="h-px w-10 bg-amber-500"></span>
              <span className="text-amber-500 font-bold uppercase tracking-[0.4em] text-[10px]">Sinotek Strategic Asset</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 uppercase italic leading-none">
              {data.title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl">
              {data.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="bg-slate-100 py-4 border-b border-slate-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center space-x-3">
          <button onClick={() => onNavigate('home')} className="hover:text-amber-600 transition-colors">Sinotek</button>
          <i className="fa-solid fa-chevron-right text-[7px] opacity-50"></i>
          <span className="opacity-70">{pageId.split('-')[0]}</span>
          <i className="fa-solid fa-chevron-right text-[7px] opacity-50"></i>
          <span className="text-slate-900">{data.title}</span>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            {/* Main Narrative Column */}
            <div className="lg:col-span-8 space-y-16">
              <div className="prose prose-slate prose-xl max-w-none">
                {data.content.map((p, idx) => (
                  <p key={idx} className="text-xl text-slate-600 leading-relaxed font-light mb-8 last:mb-0">
                    {p}
                  </p>
                ))}
              </div>

              {data.features && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-16 border-t border-slate-100">
                  {data.features.map((f, i) => (
                    <div key={i} className="group bg-slate-50 p-10 border border-slate-100 rounded-sm hover:shadow-2xl transition-all hover:bg-white hover:-translate-y-2 duration-500">
                      <div className="w-14 h-14 bg-amber-500/10 rounded-lg flex items-center justify-center mb-8 group-hover:bg-amber-500 transition-colors duration-500">
                        <i className={`fa-solid ${f.icon} text-amber-600 group-hover:text-white text-xl`}></i>
                      </div>
                      <h4 className="font-display font-bold uppercase text-slate-900 mb-4 italic text-xl tracking-tight leading-tight">{f.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed font-light">{f.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* High-Impact Visual */}
              <div className="relative h-[500px] rounded-sm overflow-hidden shadow-2xl mt-20 group">
                 <img 
                   src={data.heroImage} 
                   alt="Infrastructure Detail" 
                   className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                 <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between">
                   <div className="bg-amber-600 p-5 text-slate-900 font-bold uppercase text-xs tracking-widest shadow-xl">
                     Operational Integrity Protocol: {pageId.toUpperCase()}
                   </div>
                   <div className="text-white text-[10px] font-bold uppercase tracking-widest opacity-60">
                     © Sinotek Industrial
                   </div>
                 </div>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-40 space-y-10">
                {data.technicalSpecs && (
                  <div className="bg-slate-900 text-white p-12 rounded-sm shadow-2xl border-t-8 border-amber-600 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <i className="fa-solid fa-microchip text-7xl"></i>
                    </div>
                    <h4 className="font-display font-bold text-2xl mb-10 uppercase italic border-b border-white/10 pb-6">
                      Field Data Sheets
                    </h4>
                    <div className="space-y-10">
                      {data.technicalSpecs.map((spec, i) => (
                        <div key={i} className="flex flex-col border-b border-white/5 pb-6 last:border-0">
                          <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-2 font-bold">{spec.label}</span>
                          <span className="font-display font-bold text-3xl text-amber-500 italic tracking-tight">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-12 bg-amber-600 text-slate-900 py-5 font-bold uppercase text-xs tracking-[0.2em] hover:bg-amber-500 transition-all shadow-xl shadow-amber-900/30 transform active:scale-95">
                      Download Full Report
                    </button>
                  </div>
                )}
                
                {/* Related Links / Contextual Navigation */}
                <div className="bg-slate-50 p-12 border border-slate-100 rounded-sm">
                  <h4 className="font-display font-bold text-xl mb-10 uppercase italic border-b border-slate-200 pb-6 text-slate-900">
                    Category Exploration
                  </h4>
                  <ul className="space-y-8">
                    {relatedLinks.map((link, i) => (
                      <li 
                        key={i} 
                        onClick={() => onNavigate(link.id)}
                        className="group cursor-pointer flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-amber-600 transition-all"
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300">{link.name}</span>
                        <i className="fa-solid fa-arrow-right-long opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300"></i>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-14 pt-10 border-t border-slate-200">
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-relaxed italic">
                      "Sinotek maintains 99.9% uptime across all systems linked above."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Dynamic CTA Section */}
      <section className="bg-amber-600 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
           <i className="fa-solid fa-droplet absolute -top-10 -right-10 text-[300px]"></i>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-12">
          <div>
            <h3 className="text-slate-900 font-display font-black text-4xl md:text-5xl uppercase italic mb-4 leading-none tracking-tighter">
              Secure Your Capacity Reserve
            </h3>
            <p className="text-slate-900/80 font-bold text-lg uppercase tracking-widest">
              Connecting Texas energy to the global market since 1994.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onNavigate('contact')}
              className="bg-slate-900 text-white px-12 py-5 font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform shadow-2xl"
            >
              Request Quote
            </button>
            <button className="bg-transparent border-2 border-slate-900 text-slate-900 px-12 py-5 font-bold uppercase tracking-widest text-sm hover:bg-slate-900 hover:text-white transition-all">
              Facility Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DynamicPage;
