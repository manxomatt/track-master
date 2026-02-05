
import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const { t } = useLanguage();
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">{t.pricing.title}</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">{t.pricing.subtitle}</h3>
          
          <div className="pt-6 flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>{t.pricing.monthly}</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-12 h-6 bg-slate-200 rounded-full transition-colors focus:outline-none"
            >
              <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${isAnnual ? 'translate-x-6 bg-indigo-600' : ''}`}></div>
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>{t.pricing.annually}</span>
            <span className="ml-1 px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase">Save 20%</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {t.pricing.plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`relative p-8 rounded-3xl flex flex-col transition-all ${
                plan.popular 
                  ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-200 scale-105 z-10' 
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-xl font-bold mb-4">{plan.name}</h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className={plan.popular ? 'text-indigo-100' : 'text-slate-500'}>/mo</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-sm">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.popular ? 'bg-indigo-500' : 'bg-indigo-50'}`}>
                      <Check size={12} className={plan.popular ? 'text-white' : 'text-indigo-600'} />
                    </div>
                    <span className={plan.popular ? 'text-indigo-50' : 'text-slate-600'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                plan.popular 
                  ? 'bg-white text-indigo-600 hover:bg-slate-50' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
