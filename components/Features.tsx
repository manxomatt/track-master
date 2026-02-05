
import React from 'react';
import { useLanguage } from './LanguageContext';
import { MapPin, Maximize, History, Bell } from 'lucide-react';

const iconMap: Record<string, any> = {
  MapPin,
  Maximize,
  History,
  Bell
};

const Features: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">{t.features.title}</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">{t.features.subtitle}</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.features.list.map((feature, idx) => {
            const Icon = iconMap[feature.icon];
            return (
              <div 
                key={idx} 
                className="p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-indigo-100 transition-all border border-slate-100 group"
              >
                <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
