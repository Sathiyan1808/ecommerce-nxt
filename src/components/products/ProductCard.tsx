'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useWishlistStore } from '@/lib/store';
import { formatPrice, getDiscountPercentage } from '@/lib/utils';
import type { Product } from '@/types/database';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const isInWishlist = useWishlistStore((state) => state.isInWishlist(product.id));
    const addToWishlist = useWishlistStore((state) => state.addItem);
    const removeFromWishlist = useWishlistStore((state) => state.removeItem);

    const discount = product.compare_price
        ? getDiscountPercentage(product.price, product.compare_price)
        : 0;

    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isInWishlist) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <Link
            href={`/products/${product.slug}`}
            className="group product-card block"
        >
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100">
                {/* Product Image */}
                <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover product-image transition-transform duration-500"
                />

                {/* Discount Badge */}
                {discount > 0 && (
                    <Badge className="absolute top-3 left-3 bg-red-500 hover:bg-red-600 text-white">
                        {discount}% OFF
                    </Badge>
                )}

                {/* Wishlist Button */}
                <Button
                    variant="secondary"
                    size="icon"
                    className={`absolute top-3 right-3 rounded-full shadow-md transition-all ${isInWishlist
                            ? 'bg-red-50 text-red-500 hover:bg-red-100'
                            : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
                        }`}
                    onClick={handleWishlistToggle}
                >
                    <Heart
                        className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`}
                    />
                </Button>

                {/* Quick View Overlay (Desktop) */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex items-center justify-center">
                    <span className="text-white font-medium bg-amber-600 px-6 py-2 rounded-full">
                        Quick View
                    </span>
                </div>
            </div>

            {/* Product Info */}
            <div className="mt-4 space-y-1">
                <p className="text-xs text-amber-700 font-medium uppercase tracking-wide">
                    {product.sub_category || product.fabric}
                </p>
                <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-amber-700 transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-gray-900">
                        {formatPrice(product.price)}
                    </span>
                    {product.compare_price && (
                        <span className="text-sm text-gray-400 line-through">
                            {formatPrice(product.compare_price)}
                        </span>
                    )}
                </div>

                {/* Color Swatches */}
                {product.color.length > 0 && (
                    <div className="flex items-center gap-1 pt-1">
                        {product.color.slice(0, 4).map((color) => (
                            <span
                                key={color}
                                className="w-4 h-4 rounded-full border border-gray-300"
                                style={{
                                    background: color === 'Multi'
                                        ? 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff)'
                                        : color.toLowerCase()
                                }}
                                title={color}
                            />
                        ))}
                        {product.color.length > 4 && (
                            <span className="text-xs text-gray-500 ml-1">
                                +{product.color.length - 4}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </Link>
    );
}
