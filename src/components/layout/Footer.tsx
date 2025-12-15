import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const footerLinks = {
    shop: [
        { name: 'Silk Sarees', href: '/products?category=women-sarees' },
        { name: 'Lehengas', href: '/products?category=women-dresses&sub_category=Lehenga' },
        { name: "Men's Ethnic", href: '/products?category=men-wear' },
        { name: 'Kids Wear', href: '/products?category=kids-wear' },
        { name: 'New Arrivals', href: '/products?sort=newest' },
        { name: 'Wedding Collection', href: '/products?occasion=Wedding' },
    ],
    customer: [
        { name: 'My Account', href: '/account' },
        { name: 'Order History', href: '/orders' },
        { name: 'Track Order', href: '/orders' },
        { name: 'Wishlist', href: '/wishlist' },
        { name: 'Size Guide', href: '/size-guide' },
        { name: 'FAQs', href: '/faqs' },
    ],
    company: [
        { name: 'About Us', href: '/about' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Store Locator', href: '/stores' },
        { name: 'Careers', href: '/careers' },
        { name: 'Blog', href: '/blog' },
    ],
    policies: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms & Conditions', href: '/terms' },
        { name: 'Shipping Policy', href: '/shipping' },
        { name: 'Return & Exchange', href: '/returns' },
        { name: 'Cancellation Policy', href: '/cancellation' },
    ],
};

export function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            {/* Newsletter Section */}
            <div className="bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 py-12">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-2xl font-serif font-bold text-white mb-2">
                                Join Our Family
                            </h3>
                            <p className="text-amber-100">
                                Subscribe for exclusive offers, new arrivals & styling tips
                            </p>
                        </div>
                        <div className="flex w-full md:w-auto gap-2">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/10 border-white/20 text-white placeholder:text-amber-200 w-full md:w-80"
                            />
                            <Button className="bg-white text-amber-800 hover:bg-amber-100">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-2">
                        <Link href="/">
                            <span className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 bg-clip-text text-transparent">
                                Ethnic Elegance
                            </span>
                        </Link>
                        <p className="mt-4 text-gray-400 leading-relaxed">
                            Celebrating Indian heritage through exquisite handwoven textiles.
                            From the looms of Kanjivaram to the artistry of Banarasi,
                            we bring you the finest in ethnic fashion.
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-full hover:bg-amber-700 transition-colors"
                            >
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-full hover:bg-amber-700 transition-colors"
                            >
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-full hover:bg-amber-700 transition-colors"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-full hover:bg-amber-700 transition-colors"
                            >
                                <Youtube className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Shop</h4>
                        <ul className="space-y-2">
                            {footerLinks.shop.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-amber-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Customer</h4>
                        <ul className="space-y-2">
                            {footerLinks.customer.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-amber-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-amber-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2">
                                <MapPin className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-400">
                                    123 Silk Street, T Nagar,
                                    <br />
                                    Chennai, Tamil Nadu 600017
                                </span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-5 w-5 text-amber-500 flex-shrink-0" />
                                <a
                                    href="tel:+919876543210"
                                    className="text-gray-400 hover:text-amber-400"
                                >
                                    +91 98765 43210
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-5 w-5 text-amber-500 flex-shrink-0" />
                                <a
                                    href="mailto:hello@ethnicelegance.in"
                                    className="text-gray-400 hover:text-amber-400"
                                >
                                    hello@ethnicelegance.in
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Payment & Trust */}
                <div className="border-t border-gray-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span>Secure Payments:</span>
                            <div className="flex gap-2">
                                <span className="px-2 py-1 bg-gray-800 rounded text-xs">Razorpay</span>
                                <span className="px-2 py-1 bg-gray-800 rounded text-xs">UPI</span>
                                <span className="px-2 py-1 bg-gray-800 rounded text-xs">Cards</span>
                                <span className="px-2 py-1 bg-gray-800 rounded text-xs">NetBanking</span>
                            </div>
                        </div>
                        <div className="flex gap-4 text-sm">
                            {footerLinks.policies.slice(0, 3).map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-400 hover:text-amber-400"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
                    <p>
                        © {new Date().getFullYear()} Ethnic Elegance. All rights reserved.
                        Made with ❤️ in India
                    </p>
                </div>
            </div>

            {/* WhatsApp Button */}
            <a
                href="https://wa.me/919876543210?text=Hi! I'm interested in your ethnic wear collection."
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 p-4 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110"
                aria-label="Chat on WhatsApp"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            </a>
        </footer>
    );
}
