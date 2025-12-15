'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    User,
    Package,
    Heart,
    MapPin,
    CreditCard,
    Bell,
    LogOut,
    ChevronRight,
    Edit,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';

// Mock user data for demo
const mockUser = {
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    avatar: null,
    memberSince: 'December 2024',
};

const mockOrders = [
    {
        id: 'ORD12345678',
        date: '2024-12-10',
        status: 'Delivered',
        total: 15999,
        items: 2,
    },
    {
        id: 'ORD12345679',
        date: '2024-12-05',
        status: 'Processing',
        total: 8499,
        items: 1,
    },
];

const mockAddresses = [
    {
        id: '1',
        type: 'Home',
        name: 'Priya Sharma',
        address: '123, ABC Apartments, MG Road',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        phone: '+91 98765 43210',
        isDefault: true,
    },
    {
        id: '2',
        type: 'Office',
        name: 'Priya Sharma',
        address: '456, XYZ Tower, BKC',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400051',
        phone: '+91 98765 43210',
        isDefault: false,
    },
];

export default function AccountPage() {
    const [profile, setProfile] = useState(mockUser);
    const [isEditing, setIsEditing] = useState(false);

    const handleSaveProfile = () => {
        toast.success('Profile updated successfully!');
        setIsEditing(false);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 py-8 border-b">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16 border-2 border-amber-200">
                            <AvatarImage src={profile.avatar || undefined} />
                            <AvatarFallback className="bg-amber-100 text-amber-700 text-xl">
                                {profile.name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-gray-900">
                                {profile.name}
                            </h1>
                            <p className="text-gray-600">Member since {profile.memberSince}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <Tabs defaultValue="profile" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-flex">
                        <TabsTrigger value="profile" className="gap-2">
                            <User className="h-4 w-4" />
                            <span className="hidden sm:inline">Profile</span>
                        </TabsTrigger>
                        <TabsTrigger value="orders" className="gap-2">
                            <Package className="h-4 w-4" />
                            <span className="hidden sm:inline">Orders</span>
                        </TabsTrigger>
                        <TabsTrigger value="addresses" className="gap-2">
                            <MapPin className="h-4 w-4" />
                            <span className="hidden sm:inline">Addresses</span>
                        </TabsTrigger>
                        <TabsTrigger value="wishlist" className="gap-2">
                            <Heart className="h-4 w-4" />
                            <span className="hidden sm:inline">Wishlist</span>
                        </TabsTrigger>
                    </TabsList>

                    {/* Profile Tab */}
                    <TabsContent value="profile" className="space-y-6">
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Personal Information
                                </h2>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setIsEditing(!isEditing)}
                                >
                                    <Edit className="h-4 w-4 mr-2" />
                                    {isEditing ? 'Cancel' : 'Edit'}
                                </Button>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <Input
                                        value={profile.name}
                                        onChange={(e) =>
                                            setProfile({ ...profile, name: e.target.value })
                                        }
                                        disabled={!isEditing}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <Input
                                        type="email"
                                        value={profile.email}
                                        onChange={(e) =>
                                            setProfile({ ...profile, email: e.target.value })
                                        }
                                        disabled={!isEditing}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone
                                    </label>
                                    <Input
                                        type="tel"
                                        value={profile.phone}
                                        onChange={(e) =>
                                            setProfile({ ...profile, phone: e.target.value })
                                        }
                                        disabled={!isEditing}
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <div className="mt-6">
                                    <Button
                                        className="bg-amber-700 hover:bg-amber-800"
                                        onClick={handleSaveProfile}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Quick Links */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                            <Link
                                href="/account/notifications"
                                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <Bell className="h-5 w-5 text-gray-500" />
                                    <span>Notification Preferences</span>
                                </div>
                                <ChevronRight className="h-5 w-5 text-gray-400" />
                            </Link>
                            <Separator />
                            <Link
                                href="/account/payment-methods"
                                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <CreditCard className="h-5 w-5 text-gray-500" />
                                    <span>Payment Methods</span>
                                </div>
                                <ChevronRight className="h-5 w-5 text-gray-400" />
                            </Link>
                            <Separator />
                            <button
                                onClick={() => toast.info('Logout functionality - Connect Supabase Auth')}
                                className="flex items-center justify-between p-4 w-full hover:bg-gray-50 transition-colors text-red-600"
                            >
                                <div className="flex items-center gap-3">
                                    <LogOut className="h-5 w-5" />
                                    <span>Log Out</span>
                                </div>
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    </TabsContent>

                    {/* Orders Tab */}
                    <TabsContent value="orders">
                        <div className="bg-white rounded-xl shadow-sm">
                            <div className="p-6 border-b">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Order History
                                </h2>
                            </div>
                            <div className="divide-y">
                                {mockOrders.map((order) => (
                                    <Link
                                        key={order.id}
                                        href={`/orders/${order.id}`}
                                        className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                                    >
                                        <div>
                                            <p className="font-medium text-gray-900">{order.id}</p>
                                            <p className="text-sm text-gray-500">
                                                {new Date(order.date).toLocaleDateString('en-IN', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {order.items} item(s)
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span
                                                className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${order.status === 'Delivered'
                                                        ? 'bg-green-100 text-green-700'
                                                        : order.status === 'Processing'
                                                            ? 'bg-amber-100 text-amber-700'
                                                            : 'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                {order.status}
                                            </span>
                                            <p className="font-semibold text-gray-900 mt-1">
                                                ₹{order.total.toLocaleString('en-IN')}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </TabsContent>

                    {/* Addresses Tab */}
                    <TabsContent value="addresses">
                        <div className="bg-white rounded-xl shadow-sm">
                            <div className="p-6 border-b flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Saved Addresses
                                </h2>
                                <Button size="sm" className="bg-amber-700 hover:bg-amber-800">
                                    Add New
                                </Button>
                            </div>
                            <div className="divide-y">
                                {mockAddresses.map((address) => (
                                    <div
                                        key={address.id}
                                        className="p-4 flex items-start justify-between"
                                    >
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="font-medium text-gray-900">
                                                    {address.type}
                                                </span>
                                                {address.isDefault && (
                                                    <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">
                                                        Default
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-gray-600">{address.name}</p>
                                            <p className="text-gray-600">{address.address}</p>
                                            <p className="text-gray-600">
                                                {address.city}, {address.state} - {address.pincode}
                                            </p>
                                            <p className="text-gray-600">{address.phone}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm">
                                                Edit
                                            </Button>
                                            <Button variant="ghost" size="sm" className="text-red-600">
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </TabsContent>

                    {/* Wishlist Tab */}
                    <TabsContent value="wishlist">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <div className="text-center py-8">
                                <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">
                                    Your Wishlist
                                </h3>
                                <p className="text-gray-500 mb-4">
                                    Visit the full wishlist page to see all your saved items.
                                </p>
                                <Button asChild className="bg-amber-700 hover:bg-amber-800">
                                    <Link href="/wishlist">View Wishlist</Link>
                                </Button>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
