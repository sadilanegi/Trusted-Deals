import Hero from '../components/Hero';
import Statistics from '../components/Statistics';
import About from '../components/About';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import FeaturedProperties from '../components/FeaturedProperties';
import WhyChooseUs from '../components/WhyChooseUs';
import CTASection from '../components/CTASection';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <Statistics />
      <About />
      <Services />
      <Testimonials />
      {/* <FeaturedProperties /> */}
      <WhyChooseUs />
      <CTASection />
      <Contact />
    </>
  );
};

export default Home;
