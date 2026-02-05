
import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Menu, X, Globe, Map } from 'lucide-react';

const Navbar: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
              <Map size={24} />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">TrackMaster</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{t.nav.features}</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{t.nav.pricing}</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{t.nav.contact}</a>
            
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            
            <div className="flex items-center gap-2 text-slate-600">
              <Globe size={16} />
              <button 
                onClick={() => setLanguage('en')}
                className={`text-xs font-semibold px-2 py-1 rounded transition-colors ${language === 'en' ? 'bg-slate-100 text-indigo-600' : 'hover:text-indigo-600'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('id')}
                className={`text-xs font-semibold px-2 py-1 rounded transition-colors ${language === 'id' ? 'bg-slate-100 text-indigo-600' : 'hover:text-indigo-600'}`}
              >
                ID
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button className="text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">{t.nav.login}</button>
              <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg">
                {t.nav.getStarted}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-indigo-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#features" className="block px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600">{t.nav.features}</a>
            <a href="#pricing" className="block px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600">{t.nav.pricing}</a>
            <div className="border-t border-slate-100 my-2 pt-2 flex justify-between px-3">
              <div className="flex items-center gap-4">
                <button onClick={() => setLanguage('en')} className={`text-sm ${language === 'en' ? 'text-indigo-600 font-bold' : 'text-slate-600'}`}>English</button>
                <button onClick={() => setLanguage('id')} className={`text-sm ${language === 'id' ? 'text-indigo-600 font-bold' : 'text-slate-600'}`}>Indonesia</button>
              </div>
            </div>
            <button className="w-full text-left px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600">{t.nav.login}</button>
            <div className="px-3 pt-2">
              <button className="w-full bg-indigo-600 text-white px-5 py-3 rounded-xl text-center font-bold">
                {t.nav.getStarted}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
