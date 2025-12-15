import { Star, Truck, Shield, RefreshCw } from 'lucide-react';

const features = [
    {
        icon: Truck,
        title: 'Free Shipping',
        description: 'On orders above ₹2,999',
    },
    {
        icon: RefreshCw,
        title: 'Easy Returns',
        description: '7-day return policy',
    },
    {
        icon: Shield,
        title: 'Secure Payment',
        description: '100% secure checkout',
    },
    {
        icon: Star,
        title: 'Premium Quality',
        description: 'Handpicked textiles',
    },
];

const testimonials = [
    {
        id: 1,
        name: 'Priya Sharma',
        location: 'Mumbai',
        rating: 5,
        comment: 'Absolutely stunning Kanjivaram saree! The quality exceeded my expectations. Perfect for my sister\'s wedding.',
        image: '/images/product_saree_1_1765690533690.png',
    },
    {
        id: 2,
        name: 'Ananya Reddy',
        location: 'Hyderabad',
        rating: 5,
        comment: 'The Banarasi silk saree is a masterpiece. The zari work is intricate and beautiful. Fast delivery too!',
        image: '/images/product_saree_2_1765690549123.png',
    },
    {
        id: 3,
        name: 'Rahul Verma',
        location: 'Delhi',
        rating: 5,
        comment: 'Ordered a sherwani for my wedding. Perfect fit and premium quality fabric. Highly recommend!',
        image: '/images/hero_men_ethnic_1765690509915.png',
    },
];

export function Testimonials() {
    return (
        <>
            {/* Features Section */}
            <section className="py-12 bg-amber-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="p-3 bg-amber-100 rounded-full mb-3">
                                    <feature.icon className="h-6 w-6 text-amber-700" />
                                </div>
                                <h4 className="font-semibold text-gray-900 mb-1">
                                    {feature.title}
                                </h4>
                                <p className="text-sm text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                            What Our Customers Say
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Join thousands of happy customers who trust us for their ethnic fashion needs
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="bg-gradient-to-b from-amber-50 to-white rounded-2xl p-6 shadow-sm border border-amber-100"
                            >
                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="h-5 w-5 fill-amber-400 text-amber-400"
                                        />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-4 italic">
                                    &quot;{testimonial.comment}&quot;
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 font-bold text-lg">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {testimonial.location}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800" />
                <div className="absolute inset-0 bg-[url('/images/product_saree_1_1765690533690.png')] bg-cover bg-center opacity-10" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center text-white max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                            Celebrate Every Occasion in Style
                        </h2>
                        <p className="text-lg text-amber-100 mb-8">
                            From weddings to festivals, find the perfect ethnic ensemble that tells your story
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/products?category=women-sarees"
                                className="px-8 py-3 bg-white text-amber-800 font-semibold rounded-full hover:bg-amber-50 transition-colors"
                            >
                                Shop Women
                            </a>
                            <a
                                href="/products?category=men-wear"
                                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
                            >
                                Shop Men
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
