import { Hero } from '../components/home/Hero';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { WhySection } from '../components/home/WhySection';
import { Testimonials } from '../components/home/Testimonials';

export const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      <WhySection />
      <Testimonials />
    </div>
  );
};
