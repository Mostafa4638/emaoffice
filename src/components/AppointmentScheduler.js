import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, X, Check, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useForm } from '@formspree/react';

const AppointmentScheduler = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [state, handleFormspreeSubmit] = useForm("xvgqlqgd");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    notes: ''
  });

  const content = {
    en: {
      title: "Schedule an Appointment",
      subtitle: "Choose a convenient time for your consultation",
      date: "Select Date",
      time: "Select Time",
      form: {
        title: "Appointment Details",
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        service: "Service Type",
        notes: "Additional Notes",
        submit: "Confirm Appointment"
      },
      services: {
        tax: "Tax Planning",
        bookkeeping: "Bookkeeping",
        audit: "Audit & Assurance",
        consulting: "Business Consulting"
      },
      timeSlots: [
        "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
        "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
        "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"
      ],
      days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ],
      success: "Appointment scheduled successfully! We'll send you a confirmation email.",
      error: "Something went wrong. Please try again."
    },
    ar: {
      title: "احجز موعد",
      subtitle: "اختر وقتاً مناسباً لاستشارتك",
      date: "اختر التاريخ",
      time: "اختر الوقت",
      form: {
        title: "تفاصيل الموعد",
        name: "الاسم الكامل",
        email: "عنوان البريد الإلكتروني",
        phone: "رقم الهاتف",
        service: "نوع الخدمة",
        notes: "ملاحظات إضافية",
        submit: "تأكيد الموعد"
      },
      services: {
        tax: "التخطيط الضريبي",
        bookkeeping: "مسك الدفاتر",
        audit: "المراجعة والضمان",
        consulting: "استشارات الأعمال"
      },
      timeSlots: [
        "9:00 ص", "9:30 ص", "10:00 ص", "10:30 ص", "11:00 ص", "11:30 ص",
        "12:00 م", "12:30 م", "1:00 م", "1:30 م", "2:00 م", "2:30 م",
        "3:00 م", "3:30 م", "4:00 م", "4:30 م", "5:00 م", "5:30 م"
      ],
      days: ["أحد", "اثن", "ثلاث", "أربع", "خميس", "جمعة", "سبت"],
      months: [
        "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
        "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
      ],
      success: "تم حجز الموعد بنجاح! سنرسل لك تأكيداً عبر البريد الإلكتروني.",
      error: "حدث خطأ ما. يرجى المحاولة مرة أخرى."
    }
  };

  const currentContent = content[language];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const days = [];
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(year, month, i);
      days.push(dayDate);
    }
    return days;
  };

  const isToday = (date) => {
    const today = new Date();
    return date && date.toDateString() === today.toDateString();
  };

  const isSelected = (date) => {
    return date && selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const isAvailable = (date) => {
    if (!date) return false;
    const day = date.getDay();
    return day >= 1 && day <= 4 || day === 6;
  };

  const handleDateSelect = (date) => {
    if (isAvailable(date)) {
      setSelectedDate(date);
      setSelectedTime(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;

    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('service', formData.service);
    formDataToSend.append('notes', formData.notes);
    formDataToSend.append('appointment_date', selectedDate.toLocaleDateString());
    formDataToSend.append('appointment_time', selectedTime);
    formDataToSend.append('type', 'appointment');
    
    handleFormspreeSubmit(formDataToSend);
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-logo-navy dark:text-white">
                  {currentContent.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  {currentContent.subtitle}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-logo-navy dark:text-white mb-3 sm:mb-4">
                    {currentContent.date}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <button
                      onClick={prevMonth}
                      className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <h4 className="text-base sm:text-lg font-semibold text-logo-navy dark:text-white">
                      {currentContent.months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </h4>
                    <button
                      onClick={nextMonth}
                      className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-3 sm:mb-4">
                    {currentContent.days.map((day, index) => (
                      <div key={index} className="p-1 sm:p-2 text-center text-xs sm:text-sm font-medium text-gray-500">
                        {day}
                      </div>
                    ))}
                    {days.map((date, index) => (
                      <button
                        key={index}
                        onClick={() => handleDateSelect(date)}
                        disabled={!isAvailable(date)}
                        className={`
                          p-1 sm:p-2 text-xs sm:text-sm rounded-lg transition-all
                          ${!date ? 'invisible' : ''}
                          ${isToday(date) ? 'bg-logo-gold text-logo-navy font-semibold' : ''}
                          ${isSelected(date) ? 'bg-logo-navy text-white' : ''}
                          ${isAvailable(date) && !isToday(date) && !isSelected(date) 
                            ? 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300' 
                            : 'text-gray-400 cursor-not-allowed'}
                        `}
                      >
                        {date ? date.getDate() : ''}
                      </button>
                    ))}
                  </div>

                  {selectedDate && (
                    <div className="mt-4 sm:mt-6">
                      <h3 className="text-base sm:text-lg font-semibold text-logo-navy dark:text-white mb-3 sm:mb-4">
                        {currentContent.time}
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {currentContent.timeSlots.map((time, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedTime(time)}
                            className={`
                              p-2 sm:p-3 text-xs sm:text-sm rounded-lg border transition-all
                              ${selectedTime === time 
                                ? 'bg-logo-navy text-white border-logo-navy' 
                                : 'border-gray-300 dark:border-gray-600 hover:border-logo-gold text-gray-700 dark:text-gray-300'
                              }
                            `}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-logo-navy dark:text-white mb-3 sm:mb-4">
                    {currentContent.form.title}
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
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
                    </div>
                    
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
                        required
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
                        required
                      >
                        <option value="">
                          {language === 'en' ? 'Select a service' : 'اختر خدمة'}
                        </option>
                        {Object.entries(currentContent.services).map(([key, value]) => (
                          <option key={key} value={key}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="form-label">
                        {currentContent.form.notes}
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows="3"
                        className="form-input"
                        placeholder={language === 'en' ? 'Any specific topics you\'d like to discuss?' : 'أي مواضيع محددة تود مناقشتها؟'}
                      ></textarea>
                    </div>

                    {(selectedDate || selectedTime) && (
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 sm:p-4">
                        <h4 className="font-semibold text-logo-navy dark:text-white mb-2 text-sm sm:text-base">
                          {language === 'en' ? 'Appointment Summary' : 'ملخص الموعد'}
                        </h4>
                        <div className="space-y-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                          {selectedDate && (
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>{selectedDate.toLocaleDateString()}</span>
                            </div>
                          )}
                          {selectedTime && (
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>{selectedTime}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {state.succeeded && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-green-100 border border-green-400 text-green-700 px-3 sm:px-4 py-2 sm:py-3 rounded-lg flex items-center space-x-2 rtl:space-x-reverse text-sm sm:text-base"
                      >
                        <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>{currentContent.success}</span>
                      </motion.div>
                    )}

                    {state.errors && state.errors.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-100 border border-red-400 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded-lg flex items-center space-x-2 rtl:space-x-reverse text-sm sm:text-base"
                      >
                        <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>{currentContent.error}</span>
                      </motion.div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={state.submitting || !selectedDate || !selectedTime}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {state.submitting 
                        ? (language === 'en' ? 'Scheduling...' : 'جاري الحجز...') 
                        : currentContent.form.submit
                      }
                    </motion.button>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AppointmentScheduler; 