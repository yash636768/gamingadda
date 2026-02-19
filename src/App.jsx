import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { BuilderProvider } from './context/BuilderContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/ui/Toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/layout/Hero';
import RecentlyViewed from './components/ui/RecentlyViewed';
import Shop from './pages/Shop';
import PCBuilder from './components/builder/PCBuilder';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Auth from './pages/Auth';
import Compare from './pages/Compare';
import FPSEstimator from './pages/FPSEstimator';
import ProductDetail from './pages/ProductDetail';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

const PageWrapper = ({ children }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    {children}
  </motion.div>
);

const Home = () => (
  <div>
    <Hero />
    {/* Featured Products Section */}
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-3xl font-black tracking-tighter uppercase italic">Featured Hardware</h2>
          <div className="h-1 w-20 bg-gaming-accent mt-2" />
        </div>
        <a href="/shop" className="text-xs font-black uppercase tracking-widest text-gray-500 hover:text-gaming-accent transition-all">View All Products</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'ULTIMATE GAMING RIG', desc: 'Dominate every battlefield with raw power.' },
          { title: 'STREAMING POWERHOUSE', desc: 'Broadcast in 4K with zero frame drops.' },
          { title: 'ESPORTS MACHINE', desc: 'Competitive-grade speed and precision.' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="glass rounded-3xl p-8 border border-white/5 hover:border-gaming-accent/30 transition-all group cursor-pointer"
          >
            <div className="aspect-video bg-gaming-dark rounded-xl mb-6 overflow-hidden relative">
              <div className="w-full h-full bg-gradient-to-br from-gaming-accent/10 to-gaming-purple/10 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity">
                <div className="w-16 h-16 rounded-full border-2 border-gaming-accent/50 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-gaming-accent/20" />
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-500 mb-6">{item.desc}</p>
            <button className="text-gaming-accent font-black text-xs uppercase tracking-widest hover:tracking-[0.3em] transition-all">Explore Now</button>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Recently Viewed */}
    <RecentlyViewed />
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
        <Route path="/product/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
        <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
        <Route path="/builder" element={<PageWrapper><PCBuilder /></PageWrapper>} />
        <Route path="/wishlist" element={<PageWrapper><Wishlist /></PageWrapper>} />
        <Route path="/auth" element={<PageWrapper><Auth /></PageWrapper>} />
        <Route path="/compare" element={<PageWrapper><Compare /></PageWrapper>} />
        <Route path="/fps" element={<PageWrapper><FPSEstimator /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BuilderProvider>
          <ToastProvider>
            <Router>
              <div className="min-h-screen flex flex-col bg-gaming-dark text-white font-sans selection:bg-gaming-accent selection:text-gaming-dark transition-colors duration-300">
                <Navbar />
                <main className="flex-grow">
                  <AnimatedRoutes />
                </main>
                <Footer />
              </div>
            </Router>
          </ToastProvider>
        </BuilderProvider>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
