'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlistStore, useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

export default function WishlistPage() {
    const items = useWishlistStore((state) => state.items);
    const removeItem = useWishlistStore((state) => state.removeItem);
    const clearWishlist = useWishlistStore((state) => state.clearWishlist);
    const addToCart = useCartStore((state) => state.addItem);

    const handleMoveToCart = (productId: string) => {
        const product = items.find((p) => p.id === productId);
        if (product) {
            addToCart(
                product,
                1,
                product.sizes[0] || 'Free Size',
                product.color[0] || 'Default'
            );
            removeItem(productId);
            toast.success('Moved to cart!');
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
                <div className="p-6 bg-red-50 rounded-full mb-6">
                    <Heart className="h-16 w-16 text-red-400" />
                </div>
                <h1 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                    Your Wishlist is Empty
                </h1>
                <p className="text-gray-600 mb-6 text-center max-w-md">
                    Save your favorite items here! Browse our collection and click the heart icon to add to your wishlist.
                </p>
                <Button asChild className="bg-amber-700 hover:bg-amber-800 gap-2">
                    <Link href="/products">
                        Browse Products
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b py-6">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
                        My Wishlist ({items.length} items)
                    </h1>
                    <Button
                        variant="outline"
                        className="text-red-500 border-red-200 hover:bg-red-50"
                        onClick={clearWishlist}
                    >
                        Clear All
                    </Button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {items.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-xl overflow-hidden shadow-sm group"
                        >
                            {/* Image */}
                            <Link
                                href={`/products/${product.slug}`}
                                className="block relative aspect-[3/4] bg-gray-100"
                            >
                                <Image
                                    src={product.images[0]}
                                    alt={product.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </Link>

                            {/* Info */}
                            <div className="p-4">
                                <Link
                                    href={`/products/${product.slug}`}
                                    className="font-medium text-gray-900 hover:text-amber-700 line-clamp-2 text-sm"
                                >
                                    {product.name}
                                </Link>
                                <p className="text-lg font-bold text-amber-700 mt-2">
                                    {formatPrice(product.price)}
                                </p>

                                {/* Actions */}
                                <div className="flex gap-2 mt-3">
                                    <Button
                                        className="flex-1 bg-amber-700 hover:bg-amber-800 text-sm h-9"
                                        onClick={() => handleMoveToCart(product.id)}
                                    >
                                        <ShoppingBag className="h-4 w-4 mr-1" />
                                        Add to Cart
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-9 w-9 text-red-500 hover:text-red-600 hover:bg-red-50"
                                        onClick={() => removeItem(product.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
