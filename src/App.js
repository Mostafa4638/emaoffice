import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube, 
  Globe,
  X,
  MessageCircle
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';

import Contact from './components/Contact';
import Footer from './components/Footer';

// Social Media Ball Component
const SocialMediaBall = () => {
  const [isOpen, setIsOpen] = useState(false);

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      href: '#',
      delay: 0.1
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      href: 'https://wa.me/+201005032030',
      delay: 0.2
    },
    
  ];

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="social-ball">
      {/* Social Media Links */}
      <AnimatePresence>
        {isOpen && (
          <div className="absolute bottom-12 sm:bottom-16 right-0 mb-2 sm:mb-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                initial={{ 
                  opacity: 0, 
                  scale: 0, 
                  y: 0,
                  x: 0
                }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: -(index + 1) * 50,
                  x: 0
                }}
                exit={{ 
                  opacity: 0, 
                  scale: 0, 
                  y: 0,
                  x: 0
                }}
                transition={{ 
                  duration: 0.3, 
                  delay: social.delay,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={{ 
                  scale: 1.1,
                  y: -(index + 1) * 50 - 5
                }}
                whileTap={{ scale: 0.9 }}
                className={`absolute w-10 h-10 sm:w-12 sm:h-12 ${social.color} ${social.hoverColor} rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer transition-all duration-200 group`}
                title={social.name}
              >
                <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                
                {/* Tooltip */}
                <div className="absolute right-12 sm:right-14 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {social.name}
                  <div className="absolute top-1/2 right-0 transform translate-x-1 -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-900 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Ball */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="social-ball-button group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="social-ball-icon" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="social-ball-icon" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse Effect */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-logo-gold rounded-full"
        />
        
        {/* Tooltip */}
        <div className="absolute right-16 sm:right-20 bg-gray-900 text-white text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          {isOpen ? 'Close Social Media' : 'Connect With Us'}
          <div className="absolute top-1/2 right-0 transform translate-x-1 -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-900 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
        </div>
      </motion.button>
    </div>
  );
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-logo-navy transition-colors duration-300">
          <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
          
          <main>
            <Hero />
            <About />
            <Services />
            <WhyChoose />
            <Contact />
          </main>
          
          <Footer />
          
          {/* Social Media Ball */}
          <SocialMediaBall />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App; 