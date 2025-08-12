import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "About EMA",
      subtitle: "Your Trusted Financial Partner",
      description: "With over 20 years of experience in accounting and financial services, EMA has been helping businesses and individuals achieve their financial goals with integrity, accuracy, and personalized attention.",
      longDescription: "Our team of certified professionals combines deep industry knowledge with cutting-edge technology to deliver comprehensive financial solutions. We believe in building long-term relationships based on trust, transparency, and exceptional service.",
      stats: [
        { icon: Users, number: "500+", label: "Happy Clients" },
        { icon: Clock, number: "15+", label: "Years Experience" },
        { icon: Award, number: "100%", label: "Accuracy Rate" },
        { icon: Target, number: "24/7", label: "Support Available" }
      ]
    },
    ar: {
      title: "عن EMA",
      subtitle: "شريكك المالي الموثوق",
      description: "مع أكثر من 20 عاماً من الخبرة في المحاسبة والخدمات المالية، ساعدت EMA الشركات والأفراد في تحقيق أهدافهم المالية بنزاهة ودقة واهتمام شخصي.",
      longDescription: "يجمع فريقنا من المحترفين المعتمدين بين المعرفة العميقة بالصناعة والتكنولوجيا المتطورة لتقديم حلول مالية شاملة. نؤمن ببناء علاقات طويلة الأمد قائمة على الثقة والشفافية والخدمة الاستثنائية.",
      stats: [
        { icon: Users, number: "500+", label: "عميل سعيد" },
        { icon: Clock, number: "20+", label: "سنة خبرة" },
        { icon: Award, number: "100%", label: "معدل الدقة" },
        { icon: Target, number: "24/7", label: "دعم متاح" }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <section id="about" className="section-padding bg-white dark:bg-logo-navy">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-logo-navy dark:text-white mb-3 sm:mb-4">
            {currentContent.title}
          </h2>
          <p className="text-lg sm:text-xl text-logo-gold font-semibold mb-4 sm:mb-6">
            {currentContent.subtitle}
          </p>
          <div className="w-20 sm:w-24 h-1 bg-logo-gold mx-auto"></div>
        </motion.div>

        <div className="grid-responsive-2 items-center mb-12 sm:mb-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6 order-2 lg:order-1"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {currentContent.description}
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {currentContent.longDescription}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                {language === 'en' ? 'Learn More' : 'اعرف المزيد'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                {language === 'en' ? 'Our Team' : 'فريقنا'}
              </motion.button>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-1 lg:order-2"
          >
            <div className="bg-gradient-to-br from-logo-gold to-primary-600 rounded-2xl p-6 sm:p-8 text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-logo-gold" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                {language === 'en' ? 'Excellence in Every Detail' : 'التميز في كل التفاصيل'}
              </h3>
              <p className="text-white/90 text-sm sm:text-base">
                {language === 'en' 
                  ? 'We pride ourselves on delivering exceptional results with unwavering attention to detail and professional standards.'
                  : 'نفخر بتقديم نتائج استثنائية مع اهتمام لا يتزعزع بالتفاصيل والمعايير المهنية.'
                }
              </p>
            </div>
            
            {/* Floating elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-6 h-6 sm:w-8 sm:h-8 bg-logo-gold rounded-full"
            ></motion.div>
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-4 h-4 sm:w-6 sm:h-6 bg-logo-gold rounded-full"
            ></motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          {currentContent.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-logo-gold rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-logo-navy" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-logo-navy dark:text-white mb-1 sm:mb-2">
                {stat.number}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-medium text-xs sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About; 