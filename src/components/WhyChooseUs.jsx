import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { reasons } from '../constants/data';

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/20 blur-[100px] rounded-full pointer-events-none -z-10 translate-x-1/3"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Why Choose <span className="text-accent">Trusted Deals</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto mt-6"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div 
                key={reason.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6 group p-6 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-accent group-hover:border-accent group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-black/20">
                  <Icon className="text-accent group-hover:text-primary transition-colors duration-300" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{reason.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
