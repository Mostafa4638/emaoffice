import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useForm, ValidationError } from '@formspree/react';
import AppointmentScheduler from './AppointmentScheduler';

const Contact = () => {
  const { language } = useLanguage();
  const [state, handleFormspreeSubmit] = useForm("xvgqlqgd");
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const content = {
    en: {
      title: "Get In Touch",
      subtitle: "Let's Start a Conversation",
      description: "Ready to take your business to the next level? Contact us today for a free consultation and discover how EMA can help you achieve your financial goals.",
      form: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        service: "Service Interest",
        message: "Message",
        submit: "Send Message"
      },
      contact: {
        title: "Contact Information",
        address: "Sheikh zayed 11 district GIZA",
        phone: "+20100503203",
        email: "mr.ema22030@gmail.com",
        hours: "Saturday - Thursday: 9:00 AM - 6:00 PM"
      }
    },
    ar: {
      title: "تواصل معنا",
      subtitle: "لنبدأ محادثة",
      description: "هل أنت مستعد لرفع أعمالك إلى المستوى التالي؟ اتصل بنا اليوم للحصول على استشارة مجانية واكتشف كيف يمكن لـ EMA مساعدتك في تحقيق أهدافك المالية.",
      form: {
        name: "الاسم الكامل",
        email: "عنوان البريد الإلكتروني",
        phone: "رقم الهاتف",
        service: "الخدمة المطلوبة",
        message: "الرسالة",
        submit: "إرسال الرسالة"
      },
      contact: {
        title: "معلومات الاتصال",
        address: "الشيخ زايد الحي 11 المجاوره 3 الجيزه",
        phone: "+20100503203",
        email: "mr.ema22030@gmail.com",
        hours: "السبت - الخميس: 9:00 صباحاً - 6:00 مساءً"
      }
    }
  };

  const currentContent = content[language];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Prepare form data for Formspree
    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('service', formData.service);
    formDataToSend.append('message', formData.message);
    
    // Submit to Formspree
    handleFormspreeSubmit(formDataToSend);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: language === 'en' ? 'Address' : 'العنوان',
      content: currentContent.contact.address
    },
    {
      icon: Phone,
      title: language === 'en' ? 'Phone' : 'الهاتف',
      content: currentContent.contact.phone
    },
    {
      icon: Mail,
      title: language === 'en' ? 'Email' : 'البريد الإلكتروني',
      content: currentContent.contact.email
    },
    {
      icon: Clock,
      title: language === 'en' ? 'Business Hours' : 'ساعات العمل',
      content: currentContent.contact.hours
    }
  ];

  return (
    <section id="contact" className="section-padding bg-white dark:bg-logo-navy">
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

        <div className="grid-responsive-2">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="card p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-logo-navy dark:text-white mb-4 sm:mb-6">
                {language === 'en' ? 'Send us a Message' : 'أرسل لنا رسالة'}
              </h3>
              
              <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="form-label">
                      {currentContent.form.name}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                    <ValidationError 
                      prefix="Name" 
                      field="name"
                      errors={state.errors}
                      className="text-red-500 text-xs sm:text-sm mt-1"
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">
                      {currentContent.form.email}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                    <ValidationError 
                      prefix="Email" 
                      field="email"
                      errors={state.errors}
                      className="text-red-500 text-xs sm:text-sm mt-1"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="form-label">
                      {currentContent.form.phone}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">
                      {currentContent.form.service}
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">
                        {language === 'en' ? 'Select a service' : 'اختر خدمة'}
                      </option>
                      <option value="tax">
                        {language === 'en' ? 'Tax Planning' : 'التخطيط الضريبي'}
                      </option>
                      <option value="bookkeeping">
                        {language === 'en' ? 'Bookkeeping' : 'مسك الدفاتر'}
                      </option>
                      <option value="audit">
                        {language === 'en' ? 'Audit & Assurance' : 'المراجعة والضمان'}
                      </option>
                      <option value="consulting">
                        {language === 'en' ? 'Business Consulting' : 'استشارات الأعمال'}
                      </option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="form-label">
                    {currentContent.form.message}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="form-input"
                    required
                  ></textarea>
                  <ValidationError 
                    prefix="Message" 
                    field="message"
                    errors={state.errors}
                    className="text-red-500 text-xs sm:text-sm mt-1"
                  />
                </div>
                
                {state.succeeded ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg text-center text-sm sm:text-base"
                  >
                    {language === 'en' ? 'Thank you for your message! We will get back to you soon.' : 'شكراً لك على رسالتك! سنتواصل معك قريباً.'}
                  </motion.div>
                ) : (
                  <motion.button
                    type="submit"
                    disabled={state.submitting}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary w-full flex items-center justify-center space-x-2 rtl:space-x-reverse disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{state.submitting ? (language === 'en' ? 'Sending...' : 'جاري الإرسال...') : currentContent.form.submit}</span>
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.button>
                )}
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-logo-navy dark:text-white mb-4 sm:mb-6">
                {currentContent.contact.title}
              </h3>
              
              <div className="space-y-4 sm:space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3 sm:space-x-4 rtl:space-x-reverse"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-logo-gold rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-5 h-5 sm:w-6 sm:h-6 text-logo-navy" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-logo-navy dark:text-white mb-1 text-sm sm:text-base">
                        {info.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                        {info.content}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-logo-navy to-secondary-600 rounded-2xl p-6 sm:p-8 text-white">
              <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">
                {language === 'en' ? 'Visit Our Office' : 'زر مكتبنا'}
              </h4>
              <p className="text-white/90 mb-4 text-sm sm:text-base">
                {language === 'en' 
                  ? 'Schedule an in-person meeting to discuss your financial needs.'
                  : 'احجز اجتماعاً شخصياً لمناقشة احتياجاتك المالية.'
                }
              </p>
              <motion.button
                onClick={() => setIsSchedulerOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                {language === 'en' ? 'Schedule Meeting' : 'احجز اجتماع'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Appointment Scheduler Modal */}
      <AppointmentScheduler 
        isOpen={isSchedulerOpen} 
        onClose={() => setIsSchedulerOpen(false)} 
      />
    </section>
  );
};

export default Contact; 