/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Clock, 
  MapPin, 
  Star, 
  TrendingUp, 
  Zap, 
  CheckCircle, 
  Heart, 
  Instagram, 
  Twitter, 
  Facebook, 
  ShoppingCart, 
  ArrowRight,
  Menu as MenuIcon,
  X
} from 'lucide-react';

const products = [
  { id: 1, name: "Espresso Shot", price: 3.00, desc: "Pure, intense dark roast with rich crema.", img: "https://images.unsplash.com/photo-1510707577719-af7c184f74df?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "Signature Latte", price: 6.00, desc: "Velvety steamed milk over double shot espresso.", img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "Cold Brew", price: 5.50, desc: "Steeped for 18 hours for maximum smoothness.", img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=400" },
  { id: 4, name: "Caramel Macchiato", price: 6.50, desc: "Fresh espresso with vanilla-flavored syrup.", img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=400" },
  { id: 5, name: "Matcha Latte", price: 5.50, desc: "Premium organic matcha with oat milk.", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=400" },
  { id: 6, name: "Seasonal Blend", price: 7.00, desc: "Hand-picked beans from our current harvest.", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400" }
];

const testimonials = [
  { id: 1, name: "Sarah J.", city: "New York", quote: "The speed promise is real! I get my latte in under 2 minutes every morning. Saved my commute.", rating: 5 },
  { id: 2, name: "Marcus T.", city: "London", quote: "Best single-origin espresso I've had outside of Italy. The quality is consistent every single time.", rating: 5 },
  { id: 3, name: "Elena R.", city: "Chicago", quote: "The loyalty club is so simple. 5th coffee free? Yes please! Their oat milk lattes are incredible.", rating: 4 }
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const handleJoinClub = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsJoined(true);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen selection:bg-amber selection:text-white">
      {/* 1. STICKY NAVIGATION BAR */}
      <nav id="navbar" className="sticky top-0 z-50 bg-offwhite/90 backdrop-blur-md border-b border-espresso/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="flex items-center gap-2 group">
                <Coffee className="w-8 h-8 text-espresso group-hover:rotate-12 transition-transform" />
                <span className="text-xl md:text-2xl font-display font-bold text-espresso tracking-tight">
                  Coffee <span className="text-amber">In N Out</span>
                </span>
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#menu" className="text-espresso/70 hover:text-espresso font-medium transition-colors">Menu</a>
              <a href="#about" className="text-espresso/70 hover:text-espresso font-medium transition-colors">About</a>
              <a href="#locations" className="text-espresso/70 hover:text-espresso font-medium transition-colors">Locations</a>
              <div className="relative">
                <button onClick={addToCart} className="p-2 text-espresso hover:text-amber transition-colors relative">
                  <ShoppingCart className="w-6 h-6" />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        key={cartCount}
                        className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-amber rounded-full"
                      >
                        {cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
              <a 
                href="#menu" 
                className="bg-amber text-white px-6 py-2.5 rounded-full font-bold hover:bg-amber/90 transition-all shadow-lg shadow-amber/20 active:scale-95"
              >
                Order Now
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-4">
              <button className="relative p-2" onClick={addToCart}>
                <ShoppingCart className="w-6 h-6 text-espresso" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-amber text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-espresso"
              >
                {isMenuOpen ? <X className="w-8 h-8" /> : <MenuIcon className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-offwhite border-b border-espresso/5 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <a href="#menu" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-espresso">Menu</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-espresso">About</a>
                <a href="#locations" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-espresso">Locations</a>
                <button className="w-full bg-amber text-white py-3 rounded-xl font-bold">Order Now</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* 2. HERO SECTION */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-espresso">
          {/* Background Texture/Gradient */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#3d2817_0%,#1a0f08_100%)]"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
          </div>

          {/* Steam Effect */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i}
                className="steam-particle"
                style={{
                  left: `${20 + (i * 10)}%`,
                  width: `${60 + Math.random() * 60}px`,
                  height: `${60 + Math.random() * 60}px`,
                  animationDelay: `${i * 0.4}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 pt-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-amber/20 text-cream text-sm font-bold tracking-widest uppercase mb-6 border border-amber/30">
                Freshly Roasted Daily
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-bold text-offwhite leading-[1.1] mb-8">
                Your Perfect Cup, <br/>
                <span className="italic text-amber">In & Out</span> in Minutes
              </h1>
              <p className="text-xl md:text-2xl text-cream/80 max-w-2xl mx-auto mb-10 font-light">
                Freshly brewed specialty coffee. Made fast, made right. <br className="hidden md:block" /> Experience the artisanal craft of speed.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#menu" className="w-full sm:w-auto bg-amber text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-amber/90 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-amber/20">
                  Explore Our Menu
                </a>
                <a href="#locations" className="w-full sm:w-auto border-2 border-cream/30 text-cream px-10 py-5 rounded-full font-bold text-lg hover:bg-cream hover:text-espresso transition-all active:scale-95">
                  Find a Location
                </a>
              </div>
            </motion.div>
          </div>

          {/* Decorative element */}
          <div className="absolute -bottom-1 w-full text-offwhite">
            <svg viewBox="0 0 1440 200" fill="currentColor" preserveAspectRatio="none">
              <path d="M0,192L120,170.7C240,149,480,107,720,106.7C960,107,1200,149,1320,170.7L1440,192L1440,200L1320,200C1200,200,960,200,720,200C480,200,240,200,120,200L0,200Z"></path>
            </svg>
          </div>
        </section>

        {/* 3. SOCIAL PROOF BAR */}
        <section className="bg-amber py-8 md:py-12 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
              <div className="flex items-center gap-3 text-white">
                <Star className="w-8 h-8 fill-cream text-cream" />
                <div>
                  <div className="text-2xl font-bold leading-none">4.9★</div>
                  <div className="text-xs uppercase tracking-widest opacity-80">Rating</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <Heart className="w-8 h-8" />
                <div>
                  <div className="text-2xl font-bold leading-none">50,000+</div>
                  <div className="text-xs uppercase tracking-widest opacity-80">Happy Customers</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <MapPin className="w-8 h-8" />
                <div>
                  <div className="text-2xl font-bold leading-none">15+</div>
                  <div className="text-xs uppercase tracking-widest opacity-80">Locations</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <TrendingUp className="w-8 h-8" />
                <div>
                  <div className="text-2xl font-bold leading-none">100%</div>
                  <div className="text-xs uppercase tracking-widest opacity-80">Arabica Beans</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. MENU SECTION */}
        <section id="menu" className="py-24 bg-offwhite">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-espresso mb-4">Our Bestsellers</h2>
              <div className="w-24 h-1 bg-amber mx-auto mb-6"></div>
              <p className="text-lg text-espresso/60 max-w-xl mx-auto font-light">
                Discover our curated selection of specialty brews, handcrafted to perfection.
              </p>
            </motion.div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-espresso/5 border border-espresso/5 hover:shadow-2xl hover:-translate-y-2 transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full font-bold text-espresso shadow-lg">
                    ${product.price.toFixed(2)}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-display font-bold text-espresso mb-3 leading-none">{product.name}</h3>
                  <p className="text-espresso/60 mb-6 font-light leading-relaxed">
                    {product.desc}
                  </p>
                  <button 
                    onClick={addToCart}
                    className="w-full flex items-center justify-center gap-2 bg-espresso text-white py-4 rounded-2xl font-bold hover:bg-amber transition-colors"
                  >
                    <Plus className="w-5 h-5" /> Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. WHY CHOOSE US SECTION */}
        <section id="about" className="py-24 bg-cream/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-center md:text-left flex flex-col items-center md:items-start"
              >
                <div className="w-16 h-16 bg-amber/10 rounded-2xl flex items-center justify-center text-amber mb-6">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-display font-bold text-espresso mb-4">Speed Promise</h3>
                <p className="text-espresso/70 leading-relaxed font-light">
                  Ready in under 3 minutes. Our proprietary brewing system ensures speed without compromising the delicate notes of our beans.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-center md:text-left flex flex-col items-center md:items-start border-y lg:border-y-0 lg:border-x border-espresso/10 py-12 lg:py-0 lg:px-12"
              >
                <div className="w-16 h-16 bg-amber/10 rounded-2xl flex items-center justify-center text-amber mb-6">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-display font-bold text-espresso mb-4">Premium Beans</h3>
                <p className="text-espresso/70 leading-relaxed font-light">
                  Single-origin Arabica sourced directly from ethical cooperatives in Ethiopia and Colombia. Roasted daily for peak freshness.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center md:text-left flex flex-col items-center md:items-start"
              >
                <div className="w-16 h-16 bg-amber/10 rounded-2xl flex items-center justify-center text-amber mb-6">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-display font-bold text-espresso mb-4">Built for You</h3>
                <p className="text-espresso/70 leading-relaxed font-light">
                  100+ customization options. From rare milk alternatives to artisanal house-made syrups, create your unique signature blend.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 6. TESTIMONIALS SECTION */}
        <section className="py-24 bg-offwhite overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-espresso mb-4">What Our Customers Say</h2>
            <div className="w-24 h-1 bg-amber mx-auto"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-espresso/5 border border-espresso/5 relative"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber text-amber" />
                  ))}
                  {[...Array(5 - t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-espresso/10" />
                  ))}
                </div>
                <p className="text-xl text-espresso mb-8 font-display italic leading-relaxed">
                  "{t.quote}"
                </p>
                <div>
                  <div className="font-bold text-espresso">{t.name}</div>
                  <div className="text-sm text-espresso/50">{t.city}</div>
                </div>
                <div className="absolute top-10 right-10 text-espresso/5 opacity-40">
                  <Coffee size={48} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 7. LOYALTY / CTA SECTION */}
        <section className="bg-espresso py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-24 opacity-10 blur-3xl rounded-full bg-amber text-amber w-96 h-96 -mr-48 -mt-48"></div>
          
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-7xl font-display font-bold text-offwhite mb-6">Join Our Coffee Club</h2>
              <p className="text-xl md:text-2xl text-cream/70 mb-12 font-light">
                Get your 5th coffee free. No app needed. Just real rewards for real coffee lovers.
              </p>

              <AnimatePresence mode="wait">
                {!isJoined ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleJoinClub}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
                  >
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-grow px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all font-medium"
                    />
                    <button 
                      type="submit"
                      className="bg-amber text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber/90 transition-all active:scale-95 shadow-xl shadow-amber/20 whitespace-nowrap"
                    >
                      Join Free
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-amber/20 border border-amber/30 p-8 rounded-3xl flex items-center justify-center gap-4 text-cream"
                  >
                    <CheckCircle className="w-8 h-8 text-amber" />
                    <span className="text-xl font-bold">Welcome to the Club! Check your inbox soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-offwhite border-t border-espresso/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            {/* Logo & Tagline */}
            <div className="lg:col-span-1">
              <a href="#" className="flex items-center gap-2 mb-6">
                <Coffee className="w-8 h-8 text-espresso" />
                <span className="text-2xl font-display font-bold text-espresso tracking-tight">
                  Coffee <span className="text-amber">In N Out</span>
                </span>
              </a>
              <p className="text-espresso/60 font-light leading-relaxed max-w-xs">
                Crafting perfect moments, one cup at a time. Speed meets soul in every brew we pour.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-espresso font-bold mb-6 flex items-center gap-2">
                Quick Links
              </h4>
              <ul className="space-y-4 font-light">
                <li><a href="#menu" className="text-espresso/60 hover:text-amber transition-colors">Full Menu</a></li>
                <li><a href="#locations" className="text-espresso/60 hover:text-amber transition-colors">Locations</a></li>
                <li><a href="#about" className="text-espresso/60 hover:text-amber transition-colors">Our Story</a></li>
                <li><a href="#" className="text-espresso/60 hover:text-amber transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Social & Legal */}
            <div>
              <h4 className="text-espresso font-bold mb-6">Follow Us</h4>
              <div className="flex gap-4 mb-8">
                <a href="#" className="w-10 h-10 rounded-full bg-espresso/5 flex items-center justify-center text-espresso hover:bg-amber hover:text-white transition-all transform hover:-translate-y-1">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-espresso/5 flex items-center justify-center text-espresso hover:bg-amber hover:text-white transition-all transform hover:-translate-y-1">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-espresso/5 flex items-center justify-center text-espresso hover:bg-amber hover:text-white transition-all transform hover:-translate-y-1">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
              <ul className="space-y-4 font-light text-sm">
                <li><a href="#" className="text-espresso/60 hover:text-amber transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-espresso/60 hover:text-amber transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            {/* Availability */}
            <div className="bg-cream/40 p-8 rounded-3xl">
              <h4 className="text-espresso font-bold mb-4">Open Daily</h4>
              <div className="space-y-2 text-sm text-espresso/70">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="font-bold">6am - 8pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Sat - Sun</span>
                  <span className="font-bold">7am - 9pm</span>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-2 text-amber font-bold text-sm">
                <MapPin size={16} /> 15+ Locations Nationwide
              </div>
            </div>
          </div>

          <div className="border-t border-espresso/5 pt-10 text-center">
            <p className="text-espresso/40 text-sm font-light">
              &copy; {new Date().getFullYear()} Coffee In N Out Foods Inc. All rights reserved. 
              <span className="mx-2">|</span> 
              Made with passion & caffeine.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}
