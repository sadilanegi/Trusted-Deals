import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary z-0" />
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1920')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent z-0" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
          >
            Ready to Find Your <br />
            <span className="text-accent">Dream Property?</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-300 mb-10 leading-relaxed font-light"
          >
            Whether you are looking to buy, sell, or rent, our experts are here to guide you every step of the way with transparency and trust.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-bold rounded-full hover:bg-accent/90 transition-all hover:-translate-y-1 shadow-[0_10px_20px_rgba(212,175,55,0.3)]"
            >
              Get Free Consultation
            </a>
            <a 
              href="tel:+919136788155"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 backdrop-blur-md transition-all hover:-translate-y-1 border border-white/20"
            >
              <PhoneCall size={20} />
              Call +91 91367 88155
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
