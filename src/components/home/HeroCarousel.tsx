'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { Button } from '@/components/ui/button';
import { heroSlides } from '@/data/products';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export function HeroCarousel() {
    return (
        <section className="relative">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                    renderBullet: (index, className) => {
                        return `<span class="${className} !w-3 !h-3 !bg-white/50 !opacity-100"></span>`;
                    },
                }}
                loop={true}
                className="h-[500px] md:h-[600px] lg:h-[700px]"
            >
                {heroSlides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div className="relative h-full">
                            {/* Background Image */}
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

                            {/* Content */}
                            <div className="absolute inset-0 flex items-center">
                                <div className="container mx-auto px-4">
                                    <div className="max-w-xl text-white">
                                        <p className="text-amber-400 font-medium tracking-wider uppercase mb-2 animate-fade-in">
                                            {slide.subtitle}
                                        </p>
                                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 leading-tight">
                                            {slide.title}
                                        </h1>
                                        <p className="text-lg text-gray-200 mb-6">
                                            {slide.description}
                                        </p>
                                        <Button
                                            asChild
                                            size="lg"
                                            className="bg-amber-600 hover:bg-amber-700 text-white px-8"
                                        >
                                            <Link href={slide.link}>{slide.cta}</Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Decorative Border */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500" />
        </section>
    );
}
