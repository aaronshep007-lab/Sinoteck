
import React from 'react';
import { SERVICES } from '../constants';

const ServicesGrid: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Comprehensive Energy Solutions</h3>
          <p className="max-w-2xl mx-auto text-slate-500 text-lg">
            We offer end-to-end storage and logistics services designed to optimize flow, ensure product integrity, and maintain high standards of safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((s) => (
            <div 
              key={s.id} 
              className="group p-8 border border-slate-100 bg-slate-50 hover:bg-slate-900 transition-all duration-500 rounded-sm hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="w-14 h-14 bg-amber-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                <i className={`fa-solid ${s.icon} text-2xl text-amber-600 group-hover:text-slate-900`}></i>
              </div>
              <h4 className="text-xl font-display font-bold text-slate-900 mb-4 group-hover:text-white uppercase italic">{s.title}</h4>
              <p className="text-slate-500 group-hover:text-slate-400 leading-relaxed font-light">
                {s.description}
              </p>
              <div className="mt-8 overflow-hidden h-0.5 w-0 group-hover:w-full bg-amber-500 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
