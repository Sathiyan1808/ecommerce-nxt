'use client';

import Link from 'next/link';
import { CheckCircle, ShoppingBag, Package, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

export default function OrderSuccessPage() {
    useEffect(() => {
        // Trigger confetti animation
        const colors = ['#f59e0b', '#d97706', '#b45309'];

        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors,
        });
    }, []);

    const orderId = `ORD${Date.now().toString().slice(-8)}`;

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
            <div className="max-w-md w-full text-center">
                {/* Success Icon */}
                <div className="mb-6">
                    <div className="relative inline-block">
                        <div className="absolute inset-0 bg-green-100 rounded-full animate-ping" />
                        <div className="relative p-4 bg-green-100 rounded-full inline-flex">
                            <CheckCircle className="h-16 w-16 text-green-600" />
                        </div>
                    </div>
                </div>

                {/* Message */}
                <h1 className="text-3xl font-serif font-bold text-gray-900 mb-3">
                    Order Placed Successfully!
                </h1>
                <p className="text-gray-600 mb-6">
                    Thank you for your purchase. We&apos;ve received your order and will begin
                    processing it right away.
                </p>

                {/* Order Info */}
                <div className="bg-amber-50 rounded-xl p-6 mb-8">
                    <div className="flex items-center justify-center gap-2 text-amber-700 mb-4">
                        <Package className="h-5 w-5" />
                        <span className="font-semibold">Order ID: {orderId}</span>
                    </div>
                    <p className="text-sm text-gray-600">
                        A confirmation email with order details has been sent to your email address.
                    </p>
                </div>

                {/* Timeline */}
                <div className="text-left bg-white rounded-xl p-6 border mb-8">
                    <h3 className="font-semibold text-gray-900 mb-4">What&apos;s Next?</h3>
                    <div className="space-y-4">
                        <div className="flex gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500 mt-2" />
                            <div>
                                <p className="font-medium text-gray-900">Order Confirmed</p>
                                <p className="text-sm text-gray-500">Your order has been received</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="w-2 h-2 rounded-full bg-gray-300 mt-2" />
                            <div>
                                <p className="font-medium text-gray-600">Processing</p>
                                <p className="text-sm text-gray-500">Your order is being prepared</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="w-2 h-2 rounded-full bg-gray-300 mt-2" />
                            <div>
                                <p className="font-medium text-gray-600">Shipped</p>
                                <p className="text-sm text-gray-500">Expected within 5-7 business days</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button asChild variant="outline">
                        <Link href="/orders" className="flex items-center gap-2">
                            <Package className="h-4 w-4" />
                            View Orders
                        </Link>
                    </Button>
                    <Button asChild className="bg-amber-700 hover:bg-amber-800">
                        <Link href="/products" className="flex items-center gap-2">
                            <ShoppingBag className="h-4 w-4" />
                            Continue Shopping
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
