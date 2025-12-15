import { HeroCarousel } from '@/components/home/HeroCarousel';
import { CategoryCards } from '@/components/home/CategoryCards';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { Testimonials } from '@/components/home/Testimonials';

export default function HomePage() {
  return (
    <>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Category Cards */}
      <CategoryCards />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Testimonials & Features */}
      <Testimonials />
    </>
  );
}
