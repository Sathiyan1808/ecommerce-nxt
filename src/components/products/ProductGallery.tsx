'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ZoomIn } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from '@/components/ui/dialog';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
                <Swiper
                    spaceBetween={10}
                    navigation={true}
                    thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                    modules={[FreeMode, Navigation, Thumbs]}
                    onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                    className="h-full product-gallery-main"
                >
                    {images.map((image, index) => (
                        <SwiperSlide key={index}>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <div className="relative h-full cursor-zoom-in group">
                                        <Image
                                            src={image}
                                            alt={`${productName} - Image ${index + 1}`}
                                            fill
                                            className="object-cover"
                                            priority={index === 0}
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10">
                                            <div className="p-3 bg-white/90 rounded-full">
                                                <ZoomIn className="h-6 w-6 text-gray-800" />
                                            </div>
                                        </div>
                                    </div>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl w-full p-0 bg-transparent border-0">
                                    <div className="relative aspect-[3/4] w-full">
                                        <Image
                                            src={image}
                                            alt={`${productName} - Image ${index + 1}`}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 text-white text-sm rounded-full z-10">
                    {activeIndex + 1} / {images.length}
                </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <Swiper
                    onSwiper={setThumbsSwiper}
                    spaceBetween={8}
                    slidesPerView={4}
                    freeMode={true}
                    watchSlidesProgress={true}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="product-gallery-thumbs"
                >
                    {images.map((image, index) => (
                        <SwiperSlide key={index}>
                            <div
                                className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${activeIndex === index
                                        ? 'border-amber-600'
                                        : 'border-transparent hover:border-gray-300'
                                    }`}
                            >
                                <Image
                                    src={image}
                                    alt={`${productName} - Thumbnail ${index + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </div>
    );
}
