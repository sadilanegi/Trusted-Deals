import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { MapPin, Phone, Mail, Send, CheckCircle, Loader2, XCircle } from 'lucide-react';
import { submitContactForm } from '../api/contactApi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const validate = () => {
    const newErrors = {};
    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || name.length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!phone) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(phone)) {
      newErrors.phone = 'Enter a valid phone number';
    }
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!message || message.length < 10) newErrors.message = 'Message must be at least 10 characters';
    
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        message: formData.message.trim()
      };
      
      await submitContactForm(payload);
      
      setIsSuccess(true);
      setFormData({ name: '', phone: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionTitle 
          title="Get In Touch" 
          subtitle="Ready to find your dream property? Contact our experts today for personalized assistance."
          centered={true}
        />

        <div className="flex flex-col gap-12 mt-16 items-center">
          
          {/* Contact Details & Map */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full flex flex-col lg:flex-row gap-8"
          >
            <div className="w-full lg:w-1/2 bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 transition-all hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-primary mb-8">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex gap-5 group">
                  <div className="w-14 h-14 bg-background rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <MapPin className="text-primary group-hover:text-accent transition-colors duration-300" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Our Office</h4>
                    <p className="text-gray-500 leading-relaxed text-sm">
                      Sharma Compound, Ground Floor,<br />
                      Opp. Abhyudaya Bank, Old Nagardas Road,<br />
                      Andheri East, Mumbai – 400069
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 group">
                  <div className="w-14 h-14 bg-background rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <Phone className="text-primary group-hover:text-accent transition-colors duration-300" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Phone Numbers</h4>
                    <div className="text-gray-500 flex flex-col gap-1 text-sm">
                      <span><strong className="text-gray-700">Ravi Jain:</strong> <a href="tel:+919136788155" className="hover:text-accent transition-colors">+91 91367 88155</a></span>
                      <span><strong className="text-gray-700">Kishor Jain:</strong> <a href="tel:+919821786279" className="hover:text-accent transition-colors">+91 98217 86279</a></span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-5 group">
                  <div className="w-14 h-14 bg-background rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <Mail className="text-primary group-hover:text-accent transition-colors duration-300" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Email Address</h4>
                    <p className="text-gray-500 text-sm"><a href="mailto:ravijain6742@gmail.com" className="hover:text-accent transition-colors">ravijain6742@gmail.com</a></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 h-64 lg:h-auto min-h-[300px] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100">
              <iframe 
                src="https://maps.google.com/maps?q=Old+Nagardas+Road,+Andheri+East,+Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map"
                className="transition-all duration-700"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form - Temporarily Hidden */}
          {false && (
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 h-full relative overflow-hidden flex flex-col">
              <h3 className="text-2xl font-bold text-primary mb-2">Send us a Message</h3>
              <p className="text-gray-500 mb-8 text-sm">Fill out the form below and our experts will get back to you.</p>
              
              <AnimatePresence>
                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 z-20 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center"
                  >
                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                      <CheckCircle size={40} />
                    </div>
                    <h4 className="text-2xl font-bold text-primary mb-2">Message Sent!</h4>
                    <p className="text-gray-500 max-w-sm">Thank you! Your enquiry has been sent successfully. We'll contact you soon.</p>
                  </motion.div>
                )}

                {submitError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 z-20 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center"
                  >
                    <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-500/20">
                      <XCircle size={40} />
                    </div>
                    <h4 className="text-2xl font-bold text-red-600 mb-2">Submission Failed</h4>
                    <p className="text-gray-600 max-w-sm mb-6">{submitError}</p>
                    <button 
                      type="button"
                      onClick={() => setSubmitError(null)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-6 rounded-lg transition-colors shadow-sm"
                    >
                      Try Again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10 flex flex-col flex-grow">
                <div className="relative">
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={!!errors.name}
                    className={`block px-4 pb-3 pt-6 w-full text-sm text-gray-900 bg-background rounded-xl border appearance-none focus:outline-none focus:ring-0 peer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${errors.name ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
                    placeholder=" "
                  />
                  <label htmlFor="name" className={`absolute text-sm duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 ${errors.name ? 'text-red-500' : 'text-gray-500 peer-focus:text-primary'}`}>
                    Full Name
                  </label>
                  {errors.name && <span className="text-xs text-red-500 mt-1 absolute -bottom-5 left-1">{errors.name}</span>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                  <div className="relative">
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-invalid={!!errors.phone}
                      className={`block px-4 pb-3 pt-6 w-full text-sm text-gray-900 bg-background rounded-xl border appearance-none focus:outline-none focus:ring-0 peer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${errors.phone ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
                      placeholder=" "
                    />
                    <label htmlFor="phone" className={`absolute text-sm duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 ${errors.phone ? 'text-red-500' : 'text-gray-500 peer-focus:text-primary'}`}>
                      Phone Number
                    </label>
                    {errors.phone && <span className="text-xs text-red-500 mt-1 absolute -bottom-5 left-1">{errors.phone}</span>}
                  </div>
                  
                  <div className="relative md:mt-0 mt-2">
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-invalid={!!errors.email}
                      className={`block px-4 pb-3 pt-6 w-full text-sm text-gray-900 bg-background rounded-xl border appearance-none focus:outline-none focus:ring-0 peer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${errors.email ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
                      placeholder=" "
                    />
                    <label htmlFor="email" className={`absolute text-sm duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 ${errors.email ? 'text-red-500' : 'text-gray-500 peer-focus:text-primary'}`}>
                      Email Address
                    </label>
                    {errors.email && <span className="text-xs text-red-500 mt-1 absolute -bottom-5 left-1">{errors.email}</span>}
                  </div>
                </div>

                <div className="relative mt-2 flex-grow flex flex-col">
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={!!errors.message}
                    rows="4"
                    className={`block px-4 pb-3 pt-6 w-full flex-grow text-sm text-gray-900 bg-background rounded-xl border appearance-none focus:outline-none focus:ring-0 peer transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed ${errors.message ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
                    placeholder=" "
                  ></textarea>
                  <label htmlFor="message" className={`absolute text-sm duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 ${errors.message ? 'text-red-500' : 'text-gray-500 peer-focus:text-primary'}`}>
                    Your Message
                  </label>
                  {errors.message && <span className="text-xs text-red-500 mt-1 absolute -bottom-5 left-1">{errors.message}</span>}
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-secondary text-white font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group mt-4 shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-lg cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
          )}

        </div>
      </div>
    </section>
  );
};

export default Contact;
