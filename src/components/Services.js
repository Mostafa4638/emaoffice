import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, FileText, TrendingUp, Shield, Users, BarChart3 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import AppointmentScheduler from './AppointmentScheduler';

const Services = () => {
  const { language } = useLanguage();
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

  const content = {
    en: {
      title: "Our Services",
      subtitle: "Comprehensive Financial Solutions",
      description: "We offer a wide range of accounting and financial services tailored to meet your business needs and help you achieve your financial goals.",
      services: [
        {
          icon: Calculator,
          title: "Tax Planning & Preparation",
          description: "Strategic tax planning and accurate preparation to minimize your tax liability and maximize savings.",
          features: ["Personal Tax Returns", "Business Tax Planning", "Tax Optimization"]
        },
        {
          icon: FileText,
          title: "Bookkeeping & Accounting",
          description: "Comprehensive bookkeeping services to keep your financial records organized and up-to-date.",
          features: ["Monthly Bookkeeping", "Financial Statements", "Record Management"]
        },
        {
          icon: TrendingUp,
          title: "Financial Advisory",
          description: "Expert financial advice to help you make informed decisions for your business growth.",
          features: ["Business Planning", "Investment Advice", "Risk Management"]
        },
        {
          icon: Shield,
          title: "Audit & Assurance",
          description: "Professional audit services to ensure accuracy and compliance with financial regulations.",
          features: ["Financial Audits", "Compliance Reviews", "Internal Controls"]
        },
        {
          icon: Users,
          title: "Business Consulting",
          description: "Strategic consulting services to optimize your business operations and improve profitability.",
          features: ["Process Optimization", "Cost Analysis", "Performance Review"]
        },
        {
          icon: BarChart3,
          title: "Financial Reporting",
          description: "Comprehensive financial reporting to provide insights into your business performance.",
          features: ["Monthly Reports", "KPI Analysis", "Performance Metrics"]
        }
      ]
    },
    ar: {
      title: "خدماتنا",
      subtitle: "حلول مالية شاملة",
      description: "نقدم مجموعة واسعة من الخدمات المحاسبية والمالية المصممة لتلبية احتياجات أعمالك ومساعدتك في تحقيق أهدافك المالية.",
      services: [
        {
          icon: Calculator,
          title: "التخطيط والتحضير الضريبي",
          description: "تخطيط ضريبي استراتيجي وتحضير دقيق لتقليل التزاماتك الضريبية وتعظيم المدخرات.",
          features: ["الإقرارات الضريبية الشخصية", "التخطيط الضريبي للأعمال", "تحسين الضرائب"]
        },
        {
          icon: FileText,
          title: "مسك الدفاتر والمحاسبة",
          description: "خدمات مسك دفاتر شاملة للحفاظ على سجلاتك المالية منظمة ومحدثة.",
          features: ["مسك الدفاتر الشهري", "البيانات المالية", "إدارة السجلات"]
        },
        {
          icon: TrendingUp,
          title: "الاستشارات المالية",
          description: "نصائح مالية متخصصة لمساعدتك في اتخاذ قرارات مدروسة لنمو أعمالك.",
          features: ["تخطيط الأعمال", "نصائح الاستثمار", "إدارة المخاطر"]
        },
        {
          icon: Shield,
          title: "المراجعة والضمان",
          description: "خدمات مراجعة مهنية لضمان الدقة والامتثال للوائح المالية.",
          features: ["المراجعات المالية", "مراجعات الامتثال", "الضوابط الداخلية"]
        },
        {
          icon: Users,
          title: "استشارات الأعمال",
          description: "خدمات استشارية استراتيجية لتحسين عمليات أعمالك وزيادة الربحية.",
          features: ["تحسين العمليات", "تحليل التكاليف", "مراجعة الأداء"]
        },
        {
          icon: BarChart3,
          title: "التقارير المالية",
          description: "تقارير مالية شاملة لتوفير رؤى حول أداء أعمالك.",
          features: ["التقارير الشهرية", "تحليل مؤشرات الأداء", "مقاييس الأداء"]
        }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <section id="services" className="section-padding bg-gray-50 dark:bg-secondary-600">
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
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {currentContent.description}
          </p>
          <div className="w-20 sm:w-24 h-1 bg-logo-gold mx-auto mt-4 sm:mt-6"></div>
        </motion.div>

        <div className="grid-responsive">
          {currentContent.services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card group"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-logo-gold rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-logo-navy" />
              </div>
              
              <h3 className="text-lg sm:text-xl font-bold text-logo-navy dark:text-white mb-3 sm:mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                {service.description}
              </p>
              
              <ul className="space-y-1 sm:space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2 rtl:space-x-reverse">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-logo-gold rounded-full flex-shrink-0"></div>
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 sm:mt-6 text-logo-gold font-semibold hover:text-primary-600 transition-colors duration-200 text-sm sm:text-base"
              >
                {language === 'en' ? 'Learn More →' : 'اعرف المزيد ←'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16"
        >
          <div className="bg-gradient-to-r from-logo-navy to-secondary-600 rounded-2xl p-6 sm:p-8 text-white">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              {language === 'en' ? 'Ready to Get Started?' : 'هل أنت مستعد للبدء؟'}
            </h3>
            <p className="text-white/90 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
              {language === 'en' 
                ? 'Contact us today for a free consultation and discover how we can help your business thrive.'
                : 'اتصل بنا اليوم للحصول على استشارة مجانية واكتشف كيف يمكننا مساعدة أعمالك على الازدهار.'
              }
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              onClick={() => setIsAppointmentOpen(true)}
            >
              {language === 'en' ? 'Schedule Consultation' : 'احجز استشارة'}
            </motion.button>
          </div>
        </motion.div>
      </div>
      
      <AppointmentScheduler 
        isOpen={isAppointmentOpen} 
        onClose={() => setIsAppointmentOpen(false)} 
      />
    </section>
  );
};

export default Services; 