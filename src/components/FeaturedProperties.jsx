import SectionTitle from './SectionTitle';
import PropertyCard from './PropertyCard';
import { properties } from '../constants/data';
import { motion } from 'framer-motion';

const FeaturedProperties = () => {
  return (
    <section id="properties" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionTitle 
            title="Featured Properties" 
            subtitle="Explore our handpicked selection of premium residential and commercial spaces across Mumbai."
          />
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="#contact"
            className="hidden md:inline-flex mt-6 md:mt-0 items-center text-primary font-semibold hover:text-accent transition-colors"
          >
            View All Properties <span className="ml-2">→</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a href="#contact" className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors">
            View All Properties <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
