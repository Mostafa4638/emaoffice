import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Testimonials = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "What Our Clients Say",
      subtitle: "Trusted by Businesses Worldwide",
      description: "Don't just take our word for it. Here's what our clients have to say about their experience with EMA.",
      testimonials: [
        {
          name: "Sarah Johnson",
          position: "CEO, TechStart Inc.",
          content: "EMA has transformed our financial management. Their attention to detail and proactive approach have saved us both time and money. Highly recommended!",
          rating: 5,
          avatar: "SJ"
        },
        {
          name: "Ahmed Hassan",
          position: "Founder, Digital Solutions",
          content: "The team at EMA is incredibly professional and knowledgeable. They've helped us navigate complex tax situations and provided valuable financial advice.",
          rating: 5,
          avatar: "AH"
        },
        {
          name: "Maria Rodriguez",
          position: "CFO, Global Enterprises",
          content: "Working with EMA has been a game-changer for our business. Their expertise in international accounting has been invaluable for our expansion.",
          rating: 5,
          avatar: "MR"
        },
        {
          name: "David Chen",
          position: "Owner, Chen Consulting",
          content: "EMA's personalized service and attention to detail are unmatched. They truly care about their clients' success and it shows in their work.",
          rating: 5,
          avatar: "DC"
        },
        {
          name: "Fatima Al-Zahra",
          position: "Director, Innovation Labs",
          content: "The level of professionalism and expertise at EMA is outstanding. They've helped us optimize our financial processes and improve our bottom line.",
          rating: 5,
          avatar: "FA"
        },
        {
          name: "Robert Wilson",
          position: "Managing Partner, Wilson & Co.",
          content: "EMA's comprehensive approach to accounting and tax planning has been instrumental in our business growth. Their team is responsive and always available.",
          rating: 5,
          avatar: "RW"
        }
      ]
    },
    ar: {
      title: "ماذا يقول عملاؤنا",
      subtitle: "موثوق به من قبل الشركات في جميع أنحاء العالم",
      description: "لا تأخذ كلمتنا فقط. إليك ما يقوله عملاؤنا عن تجربتهم مع EMA.",
      testimonials: [
        {
          name: "سارة جونسون",
          position: "الرئيس التنفيذي، تيك ستارت",
          content: "لقد غيرت EMA إدارةنا المالية. اهتمامهم بالتفاصيل ونهجهم الاستباقي وفر لنا الوقت والمال. أوصي بها بشدة!",
          rating: 5,
          avatar: "سج"
        },
        {
          name: "أحمد حسن",
          position: "مؤسس، الحلول الرقمية",
          content: "فريق EMA محترف ومطلع بشكل لا يصدق. ساعدونا في التنقل في المواقف الضريبية المعقدة وقدم لنا نصائح مالية قيمة.",
          rating: 5,
          avatar: "أح"
        },
        {
          name: "ماريا رودريغيز",
          position: "المدير المالي، المؤسسات العالمية",
          content: "العمل مع EMA كان نقطة تحول لأعمالنا. خبرتهم في المحاسبة الدولية كانت لا تقدر بثمن لتوسعنا.",
          rating: 5,
          avatar: "مر"
        },
        {
          name: "ديفيد تشين",
          position: "مالك، استشارات تشين",
          content: "الخدمة الشخصية واهتمام EMA بالتفاصيل لا مثيل لهما. إنهم يهتمون حقاً بنجاح عملائهم ويظهر ذلك في عملهم.",
          rating: 5,
          avatar: "دت"
        },
        {
          name: "فاطمة الزهراء",
          position: "مديرة، مختبرات الابتكار",
          content: "مستوى الاحترافية والخبرة في EMA مذهل. ساعدونا في تحسين عملياتنا المالية وتحسين أرباحنا.",
          rating: 5,
          avatar: "فز"
        },
        {
          name: "روبرت ويلسون",
          position: "شريك إداري، ويلسون وشركاه",
          content: "النهج الشامل لـ EMA في المحاسبة والتخطيط الضريبي كان أساسياً في نمو أعمالنا. فريقهم متجاوب ومتاح دائماً.",
          rating: 5,
          avatar: "رو"
        }
      ]
    }
  };

  const currentContent = content[language];

  const renderStars = (rating) => {
    return [...Array(rating)].map((_, i) => (
      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-logo-gold text-logo-gold" />
    ));
  };

  return (
    <section id="testimonials" className="section-padding bg-gray-50 dark:bg-secondary-600">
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
          {currentContent.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 rtl:left-3 rtl:right-auto sm:rtl:left-4">
                <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-logo-gold opacity-20" />
              </div>

              {/* Rating */}
              <div className="flex mb-3 sm:mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Content */}
              <p className="text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 leading-relaxed italic text-sm sm:text-base">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-2 sm:space-x-3 rtl:space-x-reverse">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-logo-gold rounded-full flex items-center justify-center">
                  <span className="text-logo-navy font-bold text-xs sm:text-sm">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-logo-navy dark:text-white text-sm sm:text-base">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 