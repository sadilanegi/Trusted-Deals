import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import logo from '../assets/Logo-removebg-preview.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      // Disable lenis scroll while mobile menu is open
      lenis?.stop();
    } else {
      document.body.style.overflow = 'unset';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = 'unset';
      lenis?.start();
    };
  }, [mobileMenuOpen, lenis]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    // { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(href, { offset: 0, duration: 1.5 });
    } else {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
          isScrolled || mobileMenuOpen ? 'bg-primary/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-center justify-between">
            <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center gap-3 z-50 relative">
              <img src={logo} alt="Trusted Deals" className="h-10 md:h-12 w-auto object-contain drop-shadow-md" />
              <span className="text-xl md:text-2xl font-extrabold text-white tracking-widest uppercase hidden sm:block">
                Trusted<span className="text-accent font-light">Deals</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-white hover:text-accent font-medium text-sm uppercase tracking-widest transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-6">
              <a 
                href="https://wa.me/919136788155" 
                target="_blank" 
                rel="noreferrer"
                className="text-white hover:text-accent font-medium text-sm uppercase tracking-widest transition-colors"
              >
                WhatsApp
              </a>
              <a 
                href="tel:+919136788155"
                className="bg-accent hover:bg-accent/90 text-primary px-6 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all hover:-translate-y-1 hover:shadow-lg shadow-accent/20 text-sm tracking-wide"
              >
                <Phone size={16} />
                Call Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-white relative z-50 p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.2 }}>
                    <X size={28} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} transition={{ duration: 0.2 }}>
                    <Menu size={28} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.2 } }}
            className="fixed inset-0 z-50 md:hidden bg-primary/40 backdrop-blur-lg"
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 w-[80%] max-w-sm h-full bg-primary shadow-2xl pt-28 px-6 pb-8 flex flex-col border-l border-white/5"
            >
              <div className="flex flex-col gap-2 flex-grow">
                {navLinks.map((link, i) => (
                  <motion.a 
                    key={link.name} 
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + (i * 0.1) }}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="text-white hover:text-accent font-medium text-xl uppercase tracking-wider py-4 border-b border-white/5 flex items-center justify-between group"
                  >
                    {link.name}
                    <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-[-10px]">→</span>
                  </motion.a>
                ))}
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="pt-8 flex flex-col gap-4 mt-auto"
              >
                <a 
                  href="https://wa.me/919136788155"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 text-white border border-white/20 px-5 py-4 rounded-xl font-bold text-center flex justify-center items-center gap-2 hover:bg-white/20 transition-colors"
                >
                  Chat on WhatsApp
                </a>
                <a 
                  href="tel:+919136788155"
                  className="bg-accent text-primary px-5 py-4 rounded-xl font-bold text-center flex justify-center items-center gap-2 shadow-lg shadow-accent/20"
                >
                  <Phone size={20} />
                  Call: +91 91367 88155
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
