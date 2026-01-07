
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="bg-amber-500/20 p-1 rounded-sm transform rotate-45">
              <i className="fa-solid fa-droplet text-amber-500 -rotate-45 text-sm"></i>
            </div>
            <span className="text-lg font-display font-bold tracking-tighter uppercase italic text-white">
              Sinotek<span className="text-amber-500">LLC</span>
            </span>
          </div>
          
          <div className="flex space-x-8 text-sm uppercase tracking-widest font-medium">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Compliance</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Safety Portal</a>
          </div>
          
          <div className="text-xs opacity-60">
            &copy; {new Date().getFullYear()} Sinotek LLC. All rights reserved. Industrial Storage Solutions of Texas.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
