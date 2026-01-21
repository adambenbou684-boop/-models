
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BikeShowcase from './components/BikeShowcase';
import TechSection from './components/TechSection';
import AIAssistant from './components/AIAssistant';
import { MapPin, Mail, Phone, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="bg-zinc-950 pt-24 pb-12 border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-black mb-6">KABIRA <span className="text-blue-500">MOBILITY</span></h2>
          <p className="text-gray-400 max-w-md mb-8">
            Pioneering the future of urban mobility with high-performance electric motorcycles designed and engineered in India. Join the revolution.
          </p>
          <div className="flex gap-4">
            <button className="glass p-3 rounded-full hover:bg-blue-600 transition-colors"><Instagram className="w-5 h-5" /></button>
            <button className="glass p-3 rounded-full hover:bg-blue-600 transition-colors"><Twitter className="w-5 h-5" /></button>
            <button className="glass p-3 rounded-full hover:bg-blue-600 transition-colors"><Facebook className="w-5 h-5" /></button>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-sm">Explore</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#models" className="hover:text-blue-400">Bike Models</a></li>
            <li><a href="#tech" className="hover:text-blue-400">Technology</a></li>
            <li><a href="#" className="hover:text-blue-400">Dealer Network</a></li>
            <li><a href="#" className="hover:text-blue-400">Charging Infrastructure</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-sm">Contact Us</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-500" /> Verna, Goa, India</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-blue-500" /> +91 1800-XXX-XXXX</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-blue-500" /> support@kabiramobility.com</li>
          </ul>
        </div>
      </div>
      <div className="pt-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Kabira Mobility. All rights reserved. Created for the future.</p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <BikeShowcase />
        <TechSection />
        
        {/* Test Ride CTA */}
        <section id="booking" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600/10 z-0" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="glass p-12 md:p-20 rounded-[3rem] border-blue-500/20">
              <h2 className="text-4xl md:text-7xl font-black mb-6">READY TO RIDE?</h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Experience the thrill of instantaneous torque. Book a free test ride at your nearest dealer today.
              </p>
              <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-8 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-white text-black font-bold px-10 py-4 rounded-full hover:bg-blue-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
                  Get Started
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
