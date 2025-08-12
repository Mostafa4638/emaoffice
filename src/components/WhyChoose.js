import React from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, Users, Shield, CheckCircle, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const WhyChoose = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "Why Choose EMA",
      subtitle: "Excellence in Every Service",
      description: "We stand out from the competition with our commitment to excellence, personalized approach, and proven track record of success.",
      reasons: [
        {
          icon: Award,
          title: "Certified Professionals",
          description: "Our team consists of certified accountants and financial advisors with extensive industry experience."
        },
        {
          icon: Clock,
          title: "Timely Delivery",
          description: "We understand the importance of deadlines and ensure all work is completed on time, every time."
        },
        {
          icon: Users,
          title: "Personalized Service",
          description: "Every client receives personalized attention and customized solutions tailored to their specific needs."
        },
        {
          icon: Shield,
          title: "Data Security",
          description: "Your financial information is protected with the highest level of security and confidentiality."
        },
        {
          icon: CheckCircle,
          title: "Accuracy Guaranteed",
          description: "We maintain the highest standards of accuracy in all our financial calculations and reports."
        },
        {
          icon: Star,
          title: "Proven Results",
          description: "Our track record speaks for itself with hundreds of satisfied clients and successful outcomes."
        }
      ]
    },
    ar: {
      title: "لماذا تختار EMA",
      subtitle: "التميز في كل خدمة",
      description: "نتميز عن المنافسة من خلال التزامنا بالتميز والنهج الشخصي وسجل حافل بالنجاح.",
      reasons: [
        {
          icon: Award,
          title: "محترفون معتمدون",
          description: "يتكون فريقنا من محاسبين ومستشارين ماليين معتمدين بخبرة واسعة في الصناعة."
        },
        {
          icon: Clock,
          title: "التسليم في الوقت المحدد",
          description: "نفهم أهمية المواعيد النهائية ونتأكد من إكمال جميع الأعمال في الوقت المحدد، في كل مرة."
        },
        {
          icon: Users,
          title: "خدمة شخصية",
          description: "يحصل كل عميل على اهتمام شخصي وحلول مخصصة مصممة لاحتياجاتهم المحددة."
        },
        {
          icon: Shield,
          title: "أمان البيانات",
          description: "معلوماتك المالية محمية بأعلى مستوى من الأمان والسرية."
        },
        {
          icon: CheckCircle,
          title: "ضمان الدقة",
          description: "نحافظ على أعلى معايير الدقة في جميع حساباتنا وتقاريرنا المالية."
        },
        {
          icon: Star,
          title: "نتائج مثبتة",
          description: "سجلنا يتحدث عن نفسه مع مئات العملاء الراضين والنتائج الناجحة."
        }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <section id="why-choose" className="section-padding bg-white dark:bg-logo-navy">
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
          {currentContent.reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-logo-gold rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-logo-navy" />
              </div>
              
              <h3 className="text-lg sm:text-xl font-bold text-logo-navy dark:text-white mb-3 sm:mb-4">
                {reason.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 bg-gradient-to-r from-logo-navy to-secondary-600 rounded-2xl p-6 sm:p-8 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-logo-gold mb-1 sm:mb-2">20+</h3>
              <p className="text-white/90 text-xs sm:text-sm">
                {language === 'en' ? 'Years Experience' : 'سنة خبرة'}
              </p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-logo-gold mb-1 sm:mb-2">500+</h3>
              <p className="text-white/90 text-xs sm:text-sm">
                {language === 'en' ? 'Happy Clients' : 'عميل سعيد'}
              </p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-logo-gold mb-1 sm:mb-2">100%</h3>
              <p className="text-white/90 text-xs sm:text-sm">
                {language === 'en' ? 'Accuracy Rate' : 'معدل الدقة'}
              </p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-logo-gold mb-1 sm:mb-2">24/7</h3>
              <p className="text-white/90 text-xs sm:text-sm">
                {language === 'en' ? 'Support Available' : 'دعم متاح'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChoose; 