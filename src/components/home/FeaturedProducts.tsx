import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/ProductCard';
import { getFeaturedProducts } from '@/data/products';

export function FeaturedProducts() {
    const featuredProducts = getFeaturedProducts();

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">
                            Featured Collection
                        </h2>
                        <p className="text-gray-600 max-w-xl">
                            Handpicked favorites from our latest collection, curated for the discerning fashion enthusiast
                        </p>
                    </div>
                    <Button
                        asChild
                        variant="outline"
                        className="mt-4 md:mt-0 border-amber-600 text-amber-700 hover:bg-amber-50"
                    >
                        <Link href="/products" className="flex items-center gap-2">
                            View All Products
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
