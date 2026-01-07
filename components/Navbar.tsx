
import React, { useState, useEffect } from 'react';
import { NAV_STRUCTURE } from '../constants';

interface NavbarProps {
  onNavigate: (id: string) => void;
  activeId: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 py-2 shadow-xl' : 'bg-transparent py-4'} text-white border-b border-white/10`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-amber-500 p-2 rounded-sm transform rotate-45">
              <i className="fa-solid fa-droplet text-slate-900 -rotate-45 text-xl"></i>
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter uppercase italic">
              Sinotek<span className="text-amber-500">LLC</span>
            </span>
          </div>

          <div className="hidden lg:block">
            <div className="flex items-center space-x-1 uppercase font-medium text-xs tracking-[0.2em]">
              {NAV_STRUCTURE.map((item) => (
                <div 
                  key={item.id} 
                  className="relative group"
                  onMouseEnter={() => setHoveredMenu(item.id)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`px-4 py-6 hover:text-amber-500 transition-colors flex items-center space-x-1 ${activeId.startsWith(item.id.split('-')[0]) ? 'text-amber-500' : ''}`}
                  >
                    <span>{item.name}</span>
                    {item.children && <i className="fa-solid fa-chevron-down text-[10px] opacity-50"></i>}
                  </button>

                  {item.children && hoveredMenu === item.id && (
                    <div className="absolute top-full left-0 w-64 bg-slate-900 border border-slate-800 shadow-2xl py-4 animate-in fade-in slide-in-from-top-2">
                      {item.children.map((child) => (
                        <button
                          key={child.id}
                          onClick={() => {
                            onNavigate(child.id);
                            setHoveredMenu(null);
                          }}
                          className="w-full text-left px-6 py-3 hover:bg-slate-800 hover:text-amber-500 transition-colors text-xs tracking-widest"
                        >
                          {child.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={() => onNavigate('contact')}
                className="ml-6 bg-amber-600 hover:bg-amber-500 text-slate-900 px-6 py-2 rounded-sm font-bold transition-all transform hover:scale-105"
              >
                Get Quote
              </button>
            </div>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-400">
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 max-h-[80vh] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {NAV_STRUCTURE.map((item) => (
              <div key={item.id} className="py-2">
                <button
                  onClick={() => { onNavigate(item.id); if(!item.children) setIsOpen(false); }}
                  className="block w-full text-left py-2 font-bold text-amber-500 uppercase tracking-widest border-b border-slate-800"
                >
                  {item.name}
                </button>
                {item.children && (
                  <div className="pl-4 mt-2 space-y-2 border-l border-slate-800">
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => { onNavigate(child.id); setIsOpen(false); }}
                        className="block w-full text-left py-2 text-sm text-slate-300 hover:text-white"
                      >
                        {child.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
