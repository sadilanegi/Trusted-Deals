import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Target, Lightbulb, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Real Estate" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/10"></div>
            </div>
            
            {/* Floating Experience Card */}
            <div className="absolute -bottom-8 -right-8 glass-dark p-6 rounded-xl shadow-xl max-w-xs border-accent/20 hidden md:block">
              <p className="text-white font-medium text-lg leading-snug">
                "Building trust through transparency and personalized service."
              </p>
              <p className="text-accent mt-2 font-semibold">— Ravi Jain</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <SectionTitle title="About Trusted Deals" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Trusted Deals is a premier real estate consultancy based in Mumbai, driven by the vision of owner Ravi Jain. We specialize in helping clients buy, sell, rent, and invest in high-quality residential and commercial properties across the city.
              </p>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                Our approach is deeply rooted in transparency, trust, and personalized service. We believe that real estate is not just about transactions, but about building long-term relationships and guiding our clients towards sound investments with our extensive market knowledge.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="p-3 bg-accent/10 rounded-lg text-accent shrink-0">
                  <Target size={24} />
                </div>
                <div>
                  <h4 className="text-primary font-bold text-xl mb-2">Our Mission</h4>
                  <p className="text-gray-500">To simplify real estate decisions through honest advice and comprehensive support.</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-start gap-4"
              >
                <div className="p-3 bg-accent/10 rounded-lg text-accent shrink-0">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h4 className="text-primary font-bold text-xl mb-2">Our Vision</h4>
                  <p className="text-gray-500">To be Mumbai's most trusted and reliable partner for every real estate journey.</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-start gap-4 sm:col-span-2"
              >
                <div className="p-3 bg-accent/10 rounded-lg text-accent shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-primary font-bold text-xl mb-2">Core Values</h4>
                  <p className="text-gray-500">Transparency, Integrity, Client-Centricity, and Excellence in every deal we facilitate.</p>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
