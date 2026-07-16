import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { services } from '../constants/data';

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionTitle 
          title="Our Premium Services" 
          subtitle="Comprehensive real estate solutions tailored to your unique requirements and goals."
          centered={true}
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.id}
                variants={itemVariants}
                className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 group border border-gray-100 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-[100px] -z-10 transition-transform duration-500 group-hover:scale-150"></div>
                <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500 shadow-sm border border-gray-100 group-hover:border-primary">
                  <Icon className="text-primary group-hover:text-accent transition-colors duration-500" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors duration-300">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
                <div className="mt-8 flex items-center text-accent font-semibold group-hover:translate-x-2 transition-transform duration-300 cursor-pointer text-sm uppercase tracking-wide">
                  Explore <span className="ml-2">→</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
