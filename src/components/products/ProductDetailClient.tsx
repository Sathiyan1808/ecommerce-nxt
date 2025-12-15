'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    Heart,
    Minus,
    Plus,
    ShoppingBag,
    Truck,
    RefreshCw,
    Shield,
    Share2,
    Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { ProductGallery } from '@/components/products/ProductGallery';
import { SizeGuide } from '@/components/products/SizeGuide';
import { ProductCard } from '@/components/products/ProductCard';
import { useCartStore, useWishlistStore } from '@/lib/store';
import { formatPrice, getDiscountPercentage, COLOR_OPTIONS } from '@/lib/utils';
import { getProductBySlug, products } from '@/data/products';
import type { Product } from '@/types/database';
import { toast } from 'sonner';

interface ProductDetailClientProps {
    product: Product;
    relatedProducts: Product[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [selectedColor, setSelectedColor] = useState<string>(product.color[0] || '');
    const [quantity, setQuantity] = useState(1);

    const addToCart = useCartStore((state) => state.addItem);
    const isInWishlist = useWishlistStore((state) => state.isInWishlist(product.id));
    const addToWishlist = useWishlistStore((state) => state.addItem);
    const removeFromWishlist = useWishlistStore((state) => state.removeItem);

    const discount = product.compare_price
        ? getDiscountPercentage(product.price, product.compare_price)
        : 0;

    const handleAddToCart = () => {
        if (product.sizes.length > 0 && !selectedSize) {
            toast.error('Please select a size');
            return;
        }
        if (product.color.length > 0 && !selectedColor) {
            toast.error('Please select a color');
            return;
        }

        addToCart(product, quantity, selectedSize || 'Free Size', selectedColor || 'Default');
        toast.success('Added to cart!');
    };

    const handleWishlistToggle = () => {
        if (isInWishlist) {
            removeFromWishlist(product.id);
            toast.success('Removed from wishlist');
        } else {
            addToWishlist(product);
            toast.success('Added to wishlist!');
        }
    };

    const getColorHex = (colorName: string) => {
        const color = COLOR_OPTIONS.find((c) => c.name === colorName);
        return color?.value || colorName.toLowerCase();
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Breadcrumb */}
            <div className="bg-gray-50 py-3 border-b">
                <div className="container mx-auto px-4">
                    <nav className="text-sm text-gray-500">
                        <Link href="/" className="hover:text-amber-700">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/products" className="hover:text-amber-700">Products</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900">{product.name}</span>
                    </nav>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Product Gallery */}
                    <ProductGallery images={product.images} productName={product.name} />

                    {/* Product Info */}
                    <div className="space-y-6">
                        {/* Title & Price */}
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Badge variant="secondary" className="text-amber-700 bg-amber-50">
                                    {product.sub_category}
                                </Badge>
                                {product.stock < 5 && product.stock > 0 && (
                                    <Badge variant="destructive">Only {product.stock} left!</Badge>
                                )}
                            </div>
                            <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-3">
                                {product.name}
                            </h1>
                            <div className="flex items-baseline gap-3">
                                <span className="text-2xl md:text-3xl font-bold text-gray-900">
                                    {formatPrice(product.price)}
                                </span>
                                {product.compare_price && (
                                    <>
                                        <span className="text-lg text-gray-400 line-through">
                                            {formatPrice(product.compare_price)}
                                        </span>
                                        <Badge className="bg-red-500 text-white">
                                            {discount}% OFF
                                        </Badge>
                                    </>
                                )}
                            </div>
                            <p className="text-sm text-gray-500 mt-1">
                                Inclusive of all taxes
                            </p>
                        </div>

                        <Separator />

                        {/* Color Selection */}
                        {product.color.length > 0 && (
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="font-medium text-gray-900">
                                        Color: <span className="text-gray-600">{selectedColor}</span>
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {product.color.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`relative w-10 h-10 rounded-full border-2 transition-all ${selectedColor === color
                                                    ? 'border-amber-600 ring-2 ring-amber-200'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                            style={{ background: getColorHex(color) }}
                                            title={color}
                                        >
                                            {selectedColor === color && (
                                                <Check className="absolute inset-0 m-auto h-5 w-5 text-white drop-shadow-md" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Size Selection */}
                        {product.sizes.length > 0 && !product.sizes.includes('Free Size') && (
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="font-medium text-gray-900">
                                        Size: <span className="text-gray-600">{selectedSize || 'Select'}</span>
                                    </span>
                                    <SizeGuide category={product.category_id || ''} />
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${selectedSize === size
                                                    ? 'border-amber-600 bg-amber-50 text-amber-700'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity */}
                        <div>
                            <span className="font-medium text-gray-900 block mb-3">Quantity</span>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center border rounded-lg">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        disabled={quantity <= 1}
                                    >
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                    <span className="w-12 text-center font-medium">{quantity}</span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                        disabled={quantity >= product.stock}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                                <span className="text-sm text-gray-500">
                                    {product.stock} items available
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                            <Button
                                className="flex-1 bg-amber-700 hover:bg-amber-800 text-white gap-2 h-12"
                                onClick={handleAddToCart}
                                disabled={product.stock === 0}
                            >
                                <ShoppingBag className="h-5 w-5" />
                                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className={`h-12 w-12 ${isInWishlist ? 'text-red-500 border-red-200' : ''
                                    }`}
                                onClick={handleWishlistToggle}
                            >
                                <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} />
                            </Button>
                            <Button variant="outline" size="icon" className="h-12 w-12">
                                <Share2 className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-xl">
                            <div className="text-center">
                                <Truck className="h-6 w-6 mx-auto text-amber-700 mb-2" />
                                <p className="text-xs text-gray-600">Free Shipping</p>
                            </div>
                            <div className="text-center">
                                <RefreshCw className="h-6 w-6 mx-auto text-amber-700 mb-2" />
                                <p className="text-xs text-gray-600">7 Day Returns</p>
                            </div>
                            <div className="text-center">
                                <Shield className="h-6 w-6 mx-auto text-amber-700 mb-2" />
                                <p className="text-xs text-gray-600">Secure Payment</p>
                            </div>
                        </div>

                        {/* Product Details Accordion */}
                        <Accordion type="multiple" defaultValue={['description', 'details']}>
                            <AccordionItem value="description">
                                <AccordionTrigger className="font-medium">Description</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-gray-600 leading-relaxed">
                                        {product.description}
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="details">
                                <AccordionTrigger className="font-medium">Product Details</AccordionTrigger>
                                <AccordionContent>
                                    <ul className="space-y-2 text-gray-600">
                                        <li className="flex"><span className="w-32 font-medium">Fabric:</span> {product.fabric}</li>
                                        <li className="flex"><span className="w-32 font-medium">Occasion:</span> {product.occasion.join(', ')}</li>
                                        <li className="flex"><span className="w-32 font-medium">SKU:</span> {product.sku}</li>
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="shipping">
                                <AccordionTrigger className="font-medium">Shipping & Returns</AccordionTrigger>
                                <AccordionContent>
                                    <ul className="space-y-2 text-gray-600">
                                        <li>• Free shipping on orders above ₹2,999</li>
                                        <li>• Delivery within 5-7 business days</li>
                                        <li>• Easy 7-day returns for unused items</li>
                                        <li>• Cash on Delivery available</li>
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="mt-16">
                        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                            You May Also Like
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            {relatedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
