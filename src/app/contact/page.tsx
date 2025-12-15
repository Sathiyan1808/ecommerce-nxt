'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

const contactInfo = [
    {
        icon: MapPin,
        title: 'Visit Us',
        details: ['123 Fashion Street', 'Colaba, Mumbai 400001', 'Maharashtra, India'],
    },
    {
        icon: Phone,
        title: 'Call Us',
        details: ['+91 98765 43210', '+91 22 2345 6789', 'Mon-Sat: 10AM - 8PM'],
    },
    {
        icon: Mail,
        title: 'Email Us',
        details: ['support@ethnicelegance.com', 'orders@ethnicelegance.com'],
    },
    {
        icon: Clock,
        title: 'Working Hours',
        details: ['Monday - Saturday', '10:00 AM - 8:00 PM', 'Sunday: Closed'],
    },
];

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        toast.success('Message sent successfully! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setIsSubmitting(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="py-16 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                        Get in Touch
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Have questions about our products or need styling advice?
                        We&apos;re here to help you find the perfect ethnic wear.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 space-y-4">
                        {contactInfo.map((info) => (
                            <Card key={info.title}>
                                <CardContent className="p-4 flex gap-4">
                                    <div className="p-3 bg-amber-100 rounded-lg h-fit">
                                        <info.icon className="h-5 w-5 text-amber-700" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                                        {info.details.map((detail, i) => (
                                            <p key={i} className="text-gray-600 text-sm">
                                                {detail}
                                            </p>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {/* WhatsApp CTA */}
                        <Card className="bg-green-50 border-green-200">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-green-500 rounded-lg">
                                        <MessageCircle className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Quick Chat</h3>
                                        <p className="text-sm text-gray-600">Get instant help on WhatsApp</p>
                                    </div>
                                </div>
                                <a
                                    href="https://wa.me/919876543210"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 block"
                                >
                                    <Button className="w-full bg-green-500 hover:bg-green-600">
                                        Chat on WhatsApp
                                    </Button>
                                </a>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <Card className="lg:col-span-2">
                        <CardContent className="p-6 md:p-8">
                            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                                Send us a Message
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <Input
                                            name="name"
                                            placeholder="Your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Address *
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
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number
                                        </label>
                                        <Input
                                            name="phone"
                                            type="tel"
                                            placeholder="+91 98765 43210"
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Subject *
                                        </label>
                                        <Select
                                            value={formData.subject}
                                            onValueChange={(value) =>
                                                setFormData({ ...formData, subject: value })
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a topic" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="general">General Inquiry</SelectItem>
                                                <SelectItem value="order">Order Status</SelectItem>
                                                <SelectItem value="return">Returns & Refunds</SelectItem>
                                                <SelectItem value="product">Product Question</SelectItem>
                                                <SelectItem value="wholesale">Wholesale Inquiry</SelectItem>
                                                <SelectItem value="feedback">Feedback</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        rows={5}
                                        placeholder="How can we help you?"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full bg-amber-700 hover:bg-amber-800 h-12"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="mr-2 h-4 w-4" />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Map Section */}
            <section className="h-80 bg-gray-200 relative">
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-center">
                        <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500">
                            Map integration placeholder
                        </p>
                        <p className="text-sm text-gray-400">
                            123 Fashion Street, Colaba, Mumbai
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
