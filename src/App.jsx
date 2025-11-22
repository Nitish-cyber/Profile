import React, { useState, useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { cvData } from './cvData';

// Import Components
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Check system preference on mount
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <HelmetProvider>
      <div className={darkMode ? 'dark' : ''}>
        <Helmet>
          <title>{cvData.personal.name} | Portfolio</title>
          <meta name="description" content={cvData.personal.summary} />
        </Helmet>

        <div className="min-h-screen bg-slate-50 dark:bg-darkBg text-slate-800 dark:text-slate-200 transition-colors duration-300 flex flex-col md:flex-row font-sans selection:bg-primary/30">

          {/* Scroll Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary origin-left z-[60]"
            style={{ scaleX }}
          />

          {/* Mobile Header */}
          <div className="md:hidden fixed top-0 w-full bg-white/80 dark:bg-darkCard/80 backdrop-blur-md shadow-sm z-50 p-4 flex justify-between items-center border-b border-slate-200 dark:border-slate-700">
            <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              NK
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Sidebar Navigation */}
          <Sidebar
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            darkMode={darkMode}
            toggleTheme={toggleTheme}
          />

          {/* Main Content */}
          <main className="flex-1 md:ml-0 mt-16 md:mt-0 overflow-x-hidden relative">

            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
              <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
              <div className="absolute bottom-[10%] left-[5%] w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-float animation-delay-2000"></div>
            </div>

            <div className="relative z-10">
              <Hero />
              <About />
              <Experience />
              <Projects />
              <Contact />

              {/* Footer */}
              <footer className="bg-white dark:bg-darkCard border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500">
                <p>&copy; {new Date().getFullYear()} {cvData.personal.name}. All rights reserved.</p>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </HelmetProvider>
  );
}

export default App;