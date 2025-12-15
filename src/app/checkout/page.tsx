'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
    ChevronLeft,
    CreditCard,
    Truck,
    Shield,
    Tag,
    Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useCartStore } from '@/lib/store';
import { formatPrice, INDIAN_STATES } from '@/lib/utils';
import { toast } from 'sonner';

export default function CheckoutPage() {
    const router = useRouter();
    const items = useCartStore((state) => state.items);
    const getSubtotal = useCartStore((state) => state.getSubtotal);
    const clearCart = useCartStore((state) => state.clearCart);

    const [isProcessing, setIsProcessing] = useState(false);
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        apartment: '',
        city: '',
        state: '',
        pincode: '',
        saveAddress: true,
    });

    const subtotal = getSubtotal();
    const shipping = subtotal >= 2999 ? 0 : 199;
    const total = subtotal + shipping - discount;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleApplyCoupon = () => {
        if (couponCode.toUpperCase() === 'FIRST10') {
            const discountAmount = Math.round(subtotal * 0.1);
            setDiscount(discountAmount);
            toast.success(`Coupon applied! You saved ${formatPrice(discountAmount)}`);
        } else if (couponCode.toUpperCase() === 'ETHNIC20') {
            const discountAmount = Math.round(subtotal * 0.2);
            setDiscount(discountAmount);
            toast.success(`Coupon applied! You saved ${formatPrice(discountAmount)}`);
        } else {
            toast.error('Invalid coupon code');
        }
    };

    const handlePayment = async () => {
        // Validate form
        if (!formData.fullName || !formData.email || !formData.phone ||
            !formData.address || !formData.city || !formData.state || !formData.pincode) {
            toast.error('Please fill in all required fields');
            return;
        }

        setIsProcessing(true);

        // Simulate Razorpay integration
        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // In production, this would integrate with Razorpay:
            // 1. Create order on server
            // 2. Open Razorpay checkout modal
            // 3. Handle payment success/failure

            toast.success('Order placed successfully!');
            clearCart();
            router.push('/orders/success');
        } catch (error) {
            toast.error('Payment failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
                <div className="p-6 bg-amber-50 rounded-full mb-6">
                    <CreditCard className="h-16 w-16 text-amber-600" />
                </div>
                <h1 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                    Your Cart is Empty
                </h1>
                <p className="text-gray-600 mb-6 text-center max-w-md">
                    Add some items to your cart before checking out.
                </p>
                <Button asChild className="bg-amber-700 hover:bg-amber-800">
                    <Link href="/products">Browse Products</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b py-4">
                <div className="container mx-auto px-4">
                    <Link
                        href="/cart"
                        className="inline-flex items-center text-gray-600 hover:text-amber-700"
                    >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Back to Cart
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-8">
                    Checkout
                </h1>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left - Shipping Form */}
                    <div className="space-y-6">
                        {/* Contact Information */}
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                Contact Information
                            </h2>
                            <div className="grid gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name *
                                    </label>
                                    <Input
                                        name="fullName"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email *
                                        </label>
                                        <Input
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone *
                                        </label>
                                        <Input
                                            name="phone"
                                            type="tel"
                                            placeholder="+91 98765 43210"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                Shipping Address
                            </h2>
                            <div className="grid gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Street Address *
                                    </label>
                                    <Input
                                        name="address"
                                        placeholder="House/Flat No., Street Name"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Apartment, Suite, etc. (optional)
                                    </label>
                                    <Input
                                        name="apartment"
                                        placeholder="Apartment, suite, unit, building, floor, etc."
                                        value={formData.apartment}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            City *
                                        </label>
                                        <Input
                                            name="city"
                                            placeholder="City"
                                            value={formData.city}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            State *
                                        </label>
                                        <Select
                                            value={formData.state}
                                            onValueChange={(value) =>
                                                setFormData({ ...formData, state: value })
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select state" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {INDIAN_STATES.map((state) => (
                                                    <SelectItem key={state} value={state}>
                                                        {state}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        PIN Code *
                                    </label>
                                    <Input
                                        name="pincode"
                                        placeholder="6-digit PIN code"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        maxLength={6}
                                        required
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="saveAddress"
                                        checked={formData.saveAddress}
                                        onCheckedChange={(checked) =>
                                            setFormData({ ...formData, saveAddress: checked as boolean })
                                        }
                                    />
                                    <label htmlFor="saveAddress" className="text-sm text-gray-600">
                                        Save this address for future orders
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                                <Truck className="h-6 w-6 mx-auto text-amber-700 mb-2" />
                                <p className="text-xs text-gray-600">Free Shipping on ₹2,999+</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                                <Shield className="h-6 w-6 mx-auto text-amber-700 mb-2" />
                                <p className="text-xs text-gray-600">Secure Payment</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                                <Tag className="h-6 w-6 mx-auto text-amber-700 mb-2" />
                                <p className="text-xs text-gray-600">Best Prices</p>
                            </div>
                        </div>
                    </div>

                    {/* Right - Order Summary */}
                    <div>
                        <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                Order Summary
                            </h2>

                            {/* Cart Items */}
                            <div className="space-y-4 max-h-60 overflow-y-auto">
                                {items.map((item) => (
                                    <div
                                        key={`${item.product.id}-${item.size}-${item.color}`}
                                        className="flex gap-3"
                                    >
                                        <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                            <Image
                                                src={item.product.images[0]}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                            />
                                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-600 text-white text-xs rounded-full flex items-center justify-center">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 line-clamp-1">
                                                {item.product.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {item.size} / {item.color}
                                            </p>
                                            <p className="text-sm font-semibold text-amber-700 mt-1">
                                                {formatPrice(item.product.price * item.quantity)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Separator className="my-4" />

                            {/* Coupon */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Coupon Code
                                </label>
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Enter coupon code"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={handleApplyCoupon}
                                        disabled={!couponCode}
                                    >
                                        Apply
                                    </Button>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    Try: FIRST10 or ETHNIC20
                                </p>
                            </div>

                            <Separator className="my-4" />

                            {/* Totals */}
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
                                {discount > 0 && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Discount</span>
                                        <span>-{formatPrice(discount)}</span>
                                    </div>
                                )}
                            </div>

                            <Separator className="my-4" />

                            <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                                <span>Total</span>
                                <span>{formatPrice(total)}</span>
                            </div>

                            {/* Payment Button */}
                            <Button
                                className="w-full bg-amber-700 hover:bg-amber-800 h-12"
                                onClick={handlePayment}
                                disabled={isProcessing}
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <CreditCard className="mr-2 h-4 w-4" />
                                        Pay {formatPrice(total)}
                                    </>
                                )}
                            </Button>

                            {/* Payment Methods */}
                            <div className="mt-4 text-center">
                                <p className="text-xs text-gray-500 mb-3">
                                    Secure payment via Razorpay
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
