import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/products';

export function CategoryCards() {
    return (
        <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                        Shop by Category
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore our curated collection of handpicked ethnic wear for every occasion
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/products?category=${category.slug}`}
                            className="group relative overflow-hidden rounded-2xl aspect-[3/4] shadow-lg"
                        >
                            {/* Image */}
                            <Image
                                src={category.image_url || '/images/product_saree_1_1765690533690.png'}
                                alt={category.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                                <h3 className="text-white text-xl md:text-2xl font-serif font-bold mb-1">
                                    {category.name}
                                </h3>
                                <p className="text-gray-300 text-sm hidden md:block mb-3">
                                    {category.description}
                                </p>
                                <div className="flex items-center text-amber-400 text-sm font-medium group-hover:underline">
                                    Shop Now
                                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>

                            {/* Hover Border Effect */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-amber-400/50 rounded-2xl transition-colors duration-300" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
