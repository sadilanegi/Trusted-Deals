import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import logo from '../assets/Logo-removebg-preview.png';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 mb-20">
          
          {/* Brand & Info */}
          <div>
            <div className="mb-8">
              <img src={logo} alt="Trusted Deals" className="w-32 sm:w-40 md:w-48 h-auto object-contain drop-shadow-md" />
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed text-sm">
              Your premium real estate partner in Mumbai. We provide transparent and trusted solutions for buying, selling, and renting properties.
            </p>
            {/* <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1 border border-white/10 hover:border-accent shadow-lg">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1 border border-white/10 hover:border-accent shadow-lg">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1 border border-white/10 hover:border-accent shadow-lg">
                <FaLinkedinIn size={18} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1 border border-white/10 hover:border-accent shadow-lg">
                <FaTwitter size={18} />
              </a>
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white uppercase tracking-wider relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-accent transition-colors text-sm flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/50 hover:before:bg-accent">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-accent transition-colors text-sm flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/50 hover:before:bg-accent">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-accent transition-colors text-sm flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/50 hover:before:bg-accent">Our Services</a></li>
              {/* <li><a href="#testimonials" className="text-gray-400 hover:text-accent transition-colors text-sm flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/50 hover:before:bg-accent">Testimonials</a></li> */}
              <li><a href="#contact" className="text-gray-400 hover:text-accent transition-colors text-sm flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/50 hover:before:bg-accent">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white uppercase tracking-wider relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h4>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm">Residential Buying</li>
              <li className="text-gray-400 text-sm">Property Selling</li>
              <li className="text-gray-400 text-sm">Rental Services</li>
              <li className="text-gray-400 text-sm">Commercial Spaces</li>
              <li className="text-gray-400 text-sm">Investment Advisory</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white uppercase tracking-wider relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10 shrink-0">
                  <MapPin className="text-accent" size={16} />
                </div>
                <span className="text-gray-400 leading-relaxed text-sm">
                  Sharma Compound, Ground Floor, Opp. Abhyudaya Bank, Old Nagardas Road, Andheri East, Mumbai – 400069
                </span>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10 shrink-0">
                  <Phone className="text-accent" size={16} />
                </div>
                <div className="flex flex-col gap-1 text-sm">
                  <a href="tel:+919136788155" className="text-gray-400 hover:text-accent transition-colors">+91 91367 88155 (Ravi Jain)</a>
                  <a href="tel:+919821786279" className="text-gray-400 hover:text-accent transition-colors">+91 98217 86279 (Kishor Jain)</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10 shrink-0">
                  <Mail className="text-accent" size={16} />
                </div>
                <a href="mailto:ravijain6742@gmail.com" className="text-gray-400 hover:text-accent transition-colors text-sm">ravijain6742@gmail.com</a>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10 shrink-0">
                  <Clock className="text-accent" size={16} />
                </div>
                <span className="text-gray-400 text-sm">Mon - Sat: 10:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Trusted Deals by Ravi Jain. All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <span className="text-gray-500 text-sm">Registered under MahaRERA</span>
            <span className="bg-white/5 px-4 py-2 rounded-lg border border-white/10 text-gray-300 text-sm font-semibold tracking-widest">
              REG NO: A031182602439
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
