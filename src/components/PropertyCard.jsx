import { MapPin, BedDouble, Bath, Square, Building } from 'lucide-react';
import { motion } from 'framer-motion';

const PropertyCard = ({ property, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-2xl transition-all duration-300 group"
    >
      <div className="relative h-64 overflow-hidden cursor-pointer">
        <div className="absolute top-4 left-4 z-10 bg-primary/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
          {property.type}
        </div>
        <div className="absolute top-4 right-4 z-10 bg-accent text-primary px-4 py-1 rounded-full text-sm font-bold shadow-lg">
          {property.price}
        </div>
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <button className="w-full bg-accent text-primary font-bold py-3 rounded-xl hover:bg-accent/90 transition-colors">
            View Details
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors cursor-pointer">{property.title}</h3>
        <div className="flex items-center text-gray-500 mb-6">
          <MapPin size={16} className="mr-1 text-accent" />
          <span className="text-sm">{property.location}</span>
        </div>
        
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div className="flex flex-col items-center justify-center">
            <BedDouble size={20} className="text-gray-400 mb-1" />
            <span className="text-sm font-medium text-gray-700">{property.bedrooms > 0 ? property.bedrooms : '-'} Beds</span>
          </div>
          <div className="flex flex-col items-center justify-center border-x border-gray-100">
            <Bath size={20} className="text-gray-400 mb-1" />
            <span className="text-sm font-medium text-gray-700">{property.bathrooms} Baths</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <Square size={20} className="text-gray-400 mb-1" />
            <span className="text-sm font-medium text-gray-700">{property.area}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
