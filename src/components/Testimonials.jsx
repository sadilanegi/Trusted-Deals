import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../constants/data';
import SectionTitle from './SectionTitle';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-background/50 -skew-y-3 transform origin-top-left -z-10" />
      
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionTitle 
          title="What Our Clients Say" 
          subtitle="Real stories from real people who found their perfect property with us."
          centered={true}
        />

        <div className="relative mt-16 px-4 md:px-12">
          <div className="flex justify-center items-center">
            <button 
              onClick={prevSlide}
              className="absolute left-0 z-10 p-2 md:p-3 bg-white rounded-full shadow-lg text-primary hover:text-accent hover:scale-110 transition-all duration-300"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="w-full max-w-3xl overflow-hidden relative min-h-[250px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -50, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-50 flex flex-col items-center text-center mx-auto"
                >
                  <Quote className="text-accent/20 w-16 h-16 absolute top-6 left-6" />
                  <p className="text-xl md:text-2xl text-gray-700 italic mb-8 relative z-10 leading-relaxed font-light">
                    "{testimonials[currentIndex].text}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover shadow-md border-2 border-accent"
                    />
                    <div className="text-left">
                      <h4 className="font-bold text-primary text-lg">{testimonials[currentIndex].name}</h4>
                      <p className="text-accent text-sm font-medium">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button 
              onClick={nextSlide}
              className="absolute right-0 z-10 p-2 md:p-3 bg-white rounded-full shadow-lg text-primary hover:text-accent hover:scale-110 transition-all duration-300"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-accent w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
