
import React from 'react';
import { LanguageProvider } from './components/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          
          {/* Stats Bar */}
          <section className="bg-indigo-600 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div className="space-y-1">
                  <p className="text-3xl font-black text-white">50k+</p>
                  <p className="text-indigo-100 text-sm font-medium">Active Devices</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-black text-white">120+</p>
                  <p className="text-indigo-100 text-sm font-medium">Countries</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-black text-white">4.9/5</p>
                  <p className="text-indigo-100 text-sm font-medium">User Rating</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-black text-white">24/7</p>
                  <p className="text-indigo-100 text-sm font-medium">Support</p>
                </div>
              </div>
            </div>
          </section>

          <Features />
          <Pricing />

          {/* Call to Action */}
          <section id="contact" className="py-24 bg-indigo-700 relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
             <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-8">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">Ready to start tracking?</h2>
                <p className="text-xl text-indigo-100">Join thousands of businesses and individuals who trust TrackMaster for their security.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                   <button className="bg-white text-indigo-700 px-10 py-5 rounded-2xl text-lg font-black hover:bg-slate-100 transition-all shadow-xl">Get Started Now</button>
                   <button className="bg-indigo-600 text-white border border-indigo-400 px-10 py-5 rounded-2xl text-lg font-black hover:bg-indigo-500 transition-all">Schedule a Demo</button>
                </div>
             </div>
          </section>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
