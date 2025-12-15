'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
    const items = useCartStore((state) => state.items);
    const removeItem = useCartStore((state) => state.removeItem);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const getSubtotal = useCartStore((state) => state.getSubtotal);
    const clearCart = useCartStore((state) => state.clearCart);

    const subtotal = getSubtotal();
    const shipping = subtotal >= 2999 ? 0 : 199;
    const total = subtotal + shipping;

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
                <div className="p-6 bg-amber-50 rounded-full mb-6">
                    <ShoppingBag className="h-16 w-16 text-amber-600" />
                </div>
                <h1 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                    Your Cart is Empty
                </h1>
                <p className="text-gray-600 mb-6 text-center max-w-md">
                    Looks like you haven&apos;t added anything to your cart yet.
                    Start shopping to fill it with beautiful ethnic wear!
                </p>
                <Button asChild className="bg-amber-700 hover:bg-amber-800 gap-2">
                    <Link href="/products">
                        Continue Shopping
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
                <div className="container mx-auto px-4">
                    <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
                        Shopping Cart ({items.length} items)
                    </h1>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div
                                key={`${item.product.id}-${item.size}-${item.color}`}
                                className="bg-white rounded-xl p-4 md:p-6 shadow-sm"
                            >
                                <div className="flex gap-4 md:gap-6">
                                    {/* Image */}
                                    <Link
                                        href={`/products/${item.product.slug}`}
                                        className="relative w-24 h-32 md:w-32 md:h-40 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0"
                                    >
                                        <Image
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </Link>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <Link
                                            href={`/products/${item.product.slug}`}
                                            className="font-medium text-gray-900 hover:text-amber-700 line-clamp-2"
                                        >
                                            {item.product.name}
                                        </Link>
                                        <p className="text-sm text-gray-500 mt-1">
                                            Size: {item.size} | Color: {item.color}
                                        </p>
                                        <p className="text-lg font-semibold text-amber-700 mt-2">
                                            {formatPrice(item.product.price)}
                                        </p>

                                        {/* Quantity & Remove - Mobile */}
                                        <div className="flex items-center justify-between mt-4 md:hidden">
                                            <div className="flex items-center border rounded-lg">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.size,
                                                            item.color,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                >
                                                    <Minus className="h-3 w-3" />
                                                </Button>
                                                <span className="w-8 text-center text-sm">
                                                    {item.quantity}
                                                </span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.size,
                                                            item.color,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </Button>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-red-500 hover:text-red-600"
                                                onClick={() =>
                                                    removeItem(item.product.id, item.size, item.color)
                                                }
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Quantity & Remove - Desktop */}
                                    <div className="hidden md:flex flex-col items-end justify-between">
                                        <div className="flex items-center border rounded-lg">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.product.id,
                                                        item.size,
                                                        item.color,
                                                        item.quantity - 1
                                                    )
                                                }
                                            >
                                                <Minus className="h-4 w-4" />
                                            </Button>
                                            <span className="w-12 text-center font-medium">
                                                {item.quantity}
                                            </span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.product.id,
                                                        item.size,
                                                        item.color,
                                                        item.quantity + 1
                                                    )
                                                }
                                            >
                                                <Plus className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-gray-900">
                                                {formatPrice(item.product.price * item.quantity)}
                                            </p>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-red-500 hover:text-red-600 -mr-2"
                                                onClick={() =>
                                                    removeItem(item.product.id, item.size, item.color)
                                                }
                                            >
                                                <Trash2 className="h-4 w-4 mr-1" />
                                                Remove
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Clear Cart */}
                        <div className="flex justify-end">
                            <Button
                                variant="outline"
                                className="text-red-500 border-red-200 hover:bg-red-50"
                                onClick={clearCart}
                            >
                                Clear Cart
                            </Button>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                Order Summary
                            </h2>

                            <div className="space-y-3">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span>
                                        {shipping === 0 ? (
                                            <span className="text-green-600">FREE</span>
                                        ) : (
                                            formatPrice(shipping)
                                        )}
                                    </span>
                                </div>
                                {shipping > 0 && (
                                    <p className="text-xs text-amber-600">
                                        Add {formatPrice(2999 - subtotal)} more for free shipping!
                                    </p>
                                )}
                            </div>

                            <Separator className="my-4" />

                            <div className="flex justify-between text-lg font-bold text-gray-900">
                                <span>Total</span>
                                <span>{formatPrice(total)}</span>
                            </div>

                            <Button
                                asChild
                                className="w-full mt-6 bg-amber-700 hover:bg-amber-800 h-12"
                            >
                                <Link href="/checkout">Proceed to Checkout</Link>
                            </Button>

                            <Button
                                asChild
                                variant="outline"
                                className="w-full mt-3"
                            >
                                <Link href="/products">Continue Shopping</Link>
                            </Button>

                            {/* Trust Badges */}
                            <div className="mt-6 pt-6 border-t text-center">
                                <p className="text-xs text-gray-500 mb-3">
                                    Secure checkout powered by Razorpay
                                </p>
                                <div className="flex justify-center gap-2">
                                    <span className="px-2 py-1 bg-gray-100 rounded text-xs">UPI</span>
                                    <span className="px-2 py-1 bg-gray-100 rounded text-xs">Cards</span>
                                    <span className="px-2 py-1 bg-gray-100 rounded text-xs">Netbanking</span>
                                    <span className="px-2 py-1 bg-gray-100 rounded text-xs">COD</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
