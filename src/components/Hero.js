import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Calculator, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "Professional Accounting Solutions",
      subtitle: "Trusted financial expertise for your business growth",
      description: "EMA provides comprehensive accounting, tax, and financial advisory services to help your business thrive in today's competitive market.",
        cta: <a href="#contact" className="focus:outline-none">{'Get Started'}</a>,
      features: [
        { icon: Calculator, text: "Expert Tax Planning" },
        { icon: Shield, text: "Secure & Confidential" },
        { icon: TrendingUp, text: "Business Growth Focus" }
      ]
    },
    ar: {
      title: "حلول محاسبية احترافية",
      subtitle: "خبرة مالية موثوقة لنمو أعمالك",
      description: "تقدم EMA خدمات محاسبية وضريبية واستشارية شاملة لمساعدة أعمالك على الازدهار في السوق التنافسي اليوم.",
      cta: <a href="#contact" className="focus:outline-none">{'ابدأ الآن'}</a>,
      features: [
        { icon: Calculator, text: "تخطيط ضريبي متخصص" },
        { icon: Shield, text: "آمن وسري" },
        { icon: TrendingUp, text: "تركيز على نمو الأعمال" }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-logo-navy via-logo-navy to-secondary-600 dark:from-logo-navy dark:via-logo-navy dark:to-secondary-600 overflow-hidden pt-16 sm:pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-48 h-48 sm:w-72 sm:h-72 bg-logo-gold rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-logo-gold rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-right rtl:text-left order-2 lg:order-1"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight"
            >
              {currentContent.title}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-logo-gold mb-4 sm:mb-6 font-semibold"
            >
              {currentContent.subtitle}
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              {currentContent.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <span>{currentContent.cta}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center justify-center"
              >
                {language === 'en' ? 'Learn More' : 'اعرف المزيد'}
              </motion.button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12"
            >
              {currentContent.features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col items-center space-y-2 rtl:space-y-reverse"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-logo-gold rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-logo-navy" />
                  </div>
                  <span className="text-white font-medium text-xs sm:text-sm text-center">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual Element - Card Design */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px]">
              {/* Main Card */}
              <div className="bg-white dark:bg-logo-navy rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 transform rotate-1 sm:rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-logo-gold rounded-lg flex items-center justify-center">
                      <Calculator className="text-logo-navy" size={20} />
                    </div>
                    <div className="text-right">
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {language === 'ar' ? 'الرصيد الحالي' : 'Current Balance'}
                      </p>
                      <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">$127,450.00</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between items-center p-2 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                        {language === 'ar' ? 'الإيرادات' : 'Revenue'}
                      </span>
                      <span className="font-semibold text-green-600 text-sm sm:text-base">+$45,230</span>
                    </div>
                    <div className="flex justify-between items-center p-2 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                        {language === 'ar' ? 'المصروفات' : 'Expenses'}
                      </span>
                      <span className="font-semibold text-red-600 text-sm sm:text-base">-$12,450</span>
                    </div>
                    <div className="flex justify-between items-center p-2 sm:p-3 bg-logo-gold/10 dark:bg-logo-gold/20 rounded-lg">
                      <span className="text-logo-gold font-semibold text-xs sm:text-sm">
                        {language === 'ar' ? 'صافي الربح' : 'Net Profit'}
                      </span>
                      <span className="font-bold text-logo-gold text-sm sm:text-base">+$32,780</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-logo-gold rounded-xl p-2 sm:p-4 shadow-lg"
              >
                <TrendingUp className="text-logo-navy" size={20} />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 bg-logo-gold rounded-xl p-2 sm:p-4 shadow-lg"
              >
                <Shield className="text-logo-navy" size={20} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-logo-gold rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 sm:h-3 bg-logo-gold rounded-full mt-1 sm:mt-2"
          ></motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero; 