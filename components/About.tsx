
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 border-[12px] border-white shadow-2xl rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1628191139360-408306cd943a?auto=format&fit=crop&q=80&w=1000" 
                alt="Sinotek Oil Storage Facility" 
                className="w-full h-[500px] object-cover rounded-sm"
              />
              <div className="absolute -bottom-8 -right-8 bg-amber-600 text-white p-8 rounded-sm shadow-xl hidden md:block">
                <div className="text-3xl font-display font-bold">EST. 1994</div>
                <div className="text-xs uppercase tracking-widest opacity-80">Serving Texas Industry</div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">Our Heritage</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 uppercase">Reliability Built Through Decades</h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Sinotek LLC started with a single goal: to provide a secure and efficient link between upstream production and downstream demand. Today, we are one of Texas's most trusted independent storage providers.
            </p>
            
            <div className="space-y-6">
              {[
                { title: 'Strategic Network', desc: 'Connectivity to 12 major North American pipelines.' },
                { title: 'Innovation First', desc: 'Real-time digital inventory tracking for all clients.' },
                { title: 'Local Roots', desc: 'Proudly headquartered in the Energy Capital of the World, Houston.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="mt-1 bg-amber-100 p-2 rounded-full">
                    <i className="fa-solid fa-check text-amber-600 text-sm"></i>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 uppercase italic">{item.title}</h5>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
