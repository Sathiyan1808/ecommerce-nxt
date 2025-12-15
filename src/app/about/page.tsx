import Image from 'next/image';
import Link from 'next/link';
import { Heart, Award, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const values = [
    {
        icon: Heart,
        title: 'Crafted with Love',
        description: 'Every piece is handpicked and quality-checked to ensure you receive only the finest ethnic wear.',
    },
    {
        icon: Award,
        title: 'Authentic Heritage',
        description: 'We work directly with artisans across India to bring you authentic, traditional craftsmanship.',
    },
    {
        icon: Users,
        title: 'Customer First',
        description: 'Your satisfaction is our priority. We offer hassle-free returns and dedicated support.',
    },
    {
        icon: Sparkles,
        title: 'Modern Elegance',
        description: 'Traditional designs meet contemporary fashion for the modern Indian woman and man.',
    },
];

const team = [
    { name: 'Priya Mehta', role: 'Founder & CEO', image: null },
    { name: 'Raj Sharma', role: 'Creative Director', image: null },
    { name: 'Anita Singh', role: 'Head of Operations', image: null },
    { name: 'Vikram Patel', role: 'Master Craftsman', image: null },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                            Our Story
                        </h1>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Ethnic Elegance was born from a passion for preserving India&apos;s rich textile
                            heritage while making it accessible to modern fashion enthusiasts. For over a
                            decade, we&apos;ve been connecting you with the finest handcrafted ethnic wear.
                        </p>
                    </div>
                </div>
            </section>

            {/* Journey Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                            <Image
                                src="/images/hero_saree_1_1765690477476.png"
                                alt="Our journey"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                                A Journey of Passion
                            </h2>
                            <div className="space-y-4 text-gray-600">
                                <p>
                                    What started as a small boutique in Mumbai has grown into one of India&apos;s
                                    most trusted destinations for ethnic wear. Our journey began with a simple
                                    mission: to bring the beauty of Indian textiles to every home.
                                </p>
                                <p>
                                    We work directly with over 500 skilled artisans across India, from the
                                    Banarasi weavers of Varanasi to the Kanjeevaram craftsmen of Tamil Nadu.
                                    Each piece in our collection tells a story of tradition, skill, and dedication.
                                </p>
                                <p>
                                    Today, we serve customers in over 20 countries, but our commitment remains
                                    the same: delivering authentic, high-quality ethnic wear that celebrates
                                    India&apos;s diverse textile traditions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                            Our Values
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            These core principles guide everything we do at Ethnic Elegance
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value) => (
                            <div
                                key={value.title}
                                className="bg-white rounded-xl p-6 text-center shadow-sm"
                            >
                                <div className="inline-flex p-3 bg-amber-100 rounded-full mb-4">
                                    <value.icon className="h-6 w-6 text-amber-700" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 text-sm">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-amber-700 text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">10+</p>
                            <p className="text-amber-200">Years of Excellence</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">500+</p>
                            <p className="text-amber-200">Artisan Partners</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">50K+</p>
                            <p className="text-amber-200">Happy Customers</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">20+</p>
                            <p className="text-amber-200">Countries Served</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                            Meet Our Team
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            The passionate individuals behind Ethnic Elegance
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {team.map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-200 to-amber-100 flex items-center justify-center">
                                    <span className="text-4xl font-serif text-amber-700">
                                        {member.name.charAt(0)}
                                    </span>
                                </div>
                                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                                <p className="text-gray-500 text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                        Experience the Elegance
                    </h2>
                    <p className="text-gray-600 max-w-xl mx-auto mb-8">
                        Discover our curated collection of handcrafted ethnic wear and become
                        part of our growing family.
                    </p>
                    <Button asChild size="lg" className="bg-amber-700 hover:bg-amber-800">
                        <Link href="/products">Shop Now</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}
