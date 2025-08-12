import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      description: "EMA provides professional accounting and financial services to help businesses and individuals achieve their financial goals with integrity and excellence.",
      quickLinks: "Quick Links",
      services: "Services",
      contact: "Contact",
      address: "Sheikh zayed 11 district GIZA",
      phone: "+20100503203",
      email: "mr.ema22030@gmail.com",
      copyright: "© 2024 EMA Accounting. All rights reserved.",
      byMostafa: "BY MOSTAFA",
      links: {
        home: "Home",
        about: "About",
        services: "Services",
        contact: "Contact"
      },
      servicesList: {
        tax: "Tax Planning",
        bookkeeping: "Bookkeeping",
        audit: "Audit & Assurance",
        consulting: "Business Consulting",
        reporting: "Financial Reporting"
      }
    },
    ar: {
      description: "تقدم EMA خدمات محاسبية ومالية احترافية لمساعدة الشركات والأفراد في تحقيق أهدافهم المالية بنزاهة وتميز.",
      quickLinks: "روابط سريعة",
      services: "الخدمات",
      contact: "اتصل بنا",
      address: "الشيخ زايد الحي 11 المجاوره 3 الجيزه",
      phone: "+20100503203",
      email: "mr.ema22030@gmail.com",
      copyright: "© 2025 EMA Accounting. جميع الحقوق محفوظة.",
      byMostafa: "BY MOSTAFA",
      links: {
        home: "الرئيسية",
        about: "من نحن",
        services: "الخدمات",
        contact: "اتصل بنا"
      },
      servicesList: {
        tax: "التخطيط الضريبي",
        bookkeeping: "مسك الدفاتر",
        audit: "المراجعة والضمان",
        consulting: "استشارات الأعمال",
        reporting: "التقارير المالية"
      }
    }
  };

  const currentContent = content[language];
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: MessageCircle, href: "https://wa.me/+201005032030", label: "WhatsApp" }
  ];

  return (
    <footer className="bg-logo-navy text-white">
      <div className="container-custom py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 sm:space-x-3 rtl:space-x-reverse mb-4 sm:mb-6">
              <img 
                src="/img/logo.png" 
                alt="EMA Accounting Logo" 
                className="h-8 w-auto sm:h-10"
              />
              <span className="text-xl sm:text-2xl font-bold">EMA</span>
            </div>
            
            <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              {currentContent.description}
            </p>
            
            <div className="flex space-x-3 sm:space-x-4 rtl:space-x-reverse">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-logo-gold rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5 text-logo-navy" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-logo-gold">
              {currentContent.quickLinks}
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {Object.entries(currentContent.links).map(([key, value]) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="text-gray-300 hover:text-logo-gold transition-colors duration-200 text-sm sm:text-base"
                  >
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-logo-gold">
              {currentContent.services}
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {Object.entries(currentContent.servicesList).map(([key, value]) => (
                <li key={key}>
                  <a
                    href={`#services`}
                    className="text-gray-300 hover:text-logo-gold transition-colors duration-200 text-sm sm:text-base"
                  >
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-logo-gold">
              {currentContent.contact}
            </h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start space-x-2 sm:space-x-3 rtl:space-x-reverse">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-logo-gold mt-0.5 sm:mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-xs sm:text-sm">
                  {currentContent.address}
                </span>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3 rtl:space-x-reverse">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-logo-gold flex-shrink-0" />
                <a
                  href={`tel:${currentContent.phone}`}
                  className="text-gray-300 hover:text-logo-gold transition-colors duration-200 text-xs sm:text-sm"
                >
                  {currentContent.phone}
                </a>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3 rtl:space-x-reverse">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-logo-gold flex-shrink-0" />
                <a
                  href={`mailto:${currentContent.email}`}
                  className="text-gray-300 hover:text-logo-gold transition-colors duration-200 text-xs sm:text-sm"
                >
                  {currentContent.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center"
        >
          <div className="flex flex-col items-center space-y-2 sm:space-y-3">
            <p className="text-gray-400 text-xs sm:text-sm">
              {currentContent.copyright}
            </p>
            <motion.a
              href="https://wa.me/01016672305"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-logo-gold to-yellow-500 text-logo-navy font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-bold tracking-wide">
                {currentContent.byMostafa}
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 