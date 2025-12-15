'use client';

import { useState } from 'react';
import { Save, Store, Bell, CreditCard, Truck, Mail, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function SettingsPage() {
    const [storeSettings, setStoreSettings] = useState({
        storeName: 'Ethnic Elegance',
        email: 'support@ethnicelegance.com',
        phone: '+91 98765 43210',
        address: '123 Fashion Street, Mumbai, Maharashtra 400001',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
    });

    const handleSave = () => {
        toast.success('Settings saved successfully!');
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                    <p className="text-gray-500">Manage your store settings</p>
                </div>
                <Button className="bg-amber-600 hover:bg-amber-700" onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                </Button>
            </div>

            <Tabs defaultValue="general" className="space-y-6">
                <TabsList>
                    <TabsTrigger value="general" className="gap-2">
                        <Store className="h-4 w-4" />
                        General
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="gap-2">
                        <Bell className="h-4 w-4" />
                        Notifications
                    </TabsTrigger>
                    <TabsTrigger value="payments" className="gap-2">
                        <CreditCard className="h-4 w-4" />
                        Payments
                    </TabsTrigger>
                    <TabsTrigger value="shipping" className="gap-2">
                        <Truck className="h-4 w-4" />
                        Shipping
                    </TabsTrigger>
                </TabsList>

                {/* General Settings */}
                <TabsContent value="general">
                    <Card>
                        <CardHeader>
                            <CardTitle>Store Information</CardTitle>
                            <CardDescription>
                                Basic information about your store
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="text-sm font-medium">Store Name</label>
                                    <Input
                                        value={storeSettings.storeName}
                                        onChange={(e) =>
                                            setStoreSettings({ ...storeSettings, storeName: e.target.value })
                                        }
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Support Email</label>
                                    <Input
                                        type="email"
                                        value={storeSettings.email}
                                        onChange={(e) =>
                                            setStoreSettings({ ...storeSettings, email: e.target.value })
                                        }
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Phone Number</label>
                                    <Input
                                        value={storeSettings.phone}
                                        onChange={(e) =>
                                            setStoreSettings({ ...storeSettings, phone: e.target.value })
                                        }
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Currency</label>
                                    <Select
                                        value={storeSettings.currency}
                                        onValueChange={(value) =>
                                            setStoreSettings({ ...storeSettings, currency: value })
                                        }
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="INR">Indian Rupee (₹)</SelectItem>
                                            <SelectItem value="USD">US Dollar ($)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Business Address</label>
                                <Input
                                    value={storeSettings.address}
                                    onChange={(e) =>
                                        setStoreSettings({ ...storeSettings, address: e.target.value })
                                    }
                                    className="mt-1"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Social Media</CardTitle>
                            <CardDescription>
                                Connect your social media accounts
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="text-sm font-medium">Instagram</label>
                                    <Input placeholder="@yourbrand" className="mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Facebook</label>
                                    <Input placeholder="facebook.com/yourbrand" className="mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">WhatsApp</label>
                                    <Input placeholder="+91 98765 43210" className="mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">YouTube</label>
                                    <Input placeholder="youtube.com/@yourbrand" className="mt-1" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notifications Settings */}
                <TabsContent value="notifications">
                    <Card>
                        <CardHeader>
                            <CardTitle>Email Notifications</CardTitle>
                            <CardDescription>
                                Configure email notifications for orders and customers
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <p className="font-medium">New Order</p>
                                    <p className="text-sm text-gray-500">
                                        Get notified when a new order is placed
                                    </p>
                                </div>
                                <Checkbox defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <p className="font-medium">Order Status Update</p>
                                    <p className="text-sm text-gray-500">
                                        Notify customers when order status changes
                                    </p>
                                </div>
                                <Checkbox defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <p className="font-medium">Low Stock Alert</p>
                                    <p className="text-sm text-gray-500">
                                        Get notified when product stock is low
                                    </p>
                                </div>
                                <Checkbox defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <p className="font-medium">New Review</p>
                                    <p className="text-sm text-gray-500">
                                        Get notified when a customer leaves a review
                                    </p>
                                </div>
                                <Checkbox />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Payment Settings */}
                <TabsContent value="payments">
                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Gateway</CardTitle>
                            <CardDescription>
                                Configure Razorpay for payment processing
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                                <div className="flex items-center gap-2 text-amber-700 mb-2">
                                    <Shield className="h-5 w-5" />
                                    <span className="font-medium">Razorpay Integration</span>
                                </div>
                                <p className="text-sm text-amber-600">
                                    Your payment credentials are stored securely in environment variables.
                                </p>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="text-sm font-medium">Razorpay Key ID</label>
                                    <Input type="password" value="rzp_test_••••••••" disabled className="mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Razorpay Key Secret</label>
                                    <Input type="password" value="••••••••••••••••" disabled className="mt-1" />
                                </div>
                            </div>
                            <Separator />
                            <div className="space-y-3">
                                <p className="font-medium">Payment Methods</p>
                                <div className="flex items-center gap-3">
                                    <Checkbox id="upi" defaultChecked />
                                    <label htmlFor="upi" className="text-sm">UPI</label>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Checkbox id="cards" defaultChecked />
                                    <label htmlFor="cards" className="text-sm">Credit/Debit Cards</label>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Checkbox id="netbanking" defaultChecked />
                                    <label htmlFor="netbanking" className="text-sm">Net Banking</label>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Checkbox id="cod" defaultChecked />
                                    <label htmlFor="cod" className="text-sm">Cash on Delivery</label>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Shipping Settings */}
                <TabsContent value="shipping">
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Options</CardTitle>
                            <CardDescription>
                                Configure shipping rates and options
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="text-sm font-medium">Free Shipping Threshold</label>
                                    <Input type="number" defaultValue="2999" className="mt-1" />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Orders above this amount get free shipping
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Standard Shipping Rate</label>
                                    <Input type="number" defaultValue="199" className="mt-1" />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Flat rate for orders below threshold
                                    </p>
                                </div>
                            </div>
                            <Separator />
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="text-sm font-medium">Processing Time</label>
                                    <Select defaultValue="2">
                                        <SelectTrigger className="mt-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">1-2 business days</SelectItem>
                                            <SelectItem value="2">2-3 business days</SelectItem>
                                            <SelectItem value="3">3-5 business days</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Delivery Time</label>
                                    <Select defaultValue="5">
                                        <SelectTrigger className="mt-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="3">3-5 business days</SelectItem>
                                            <SelectItem value="5">5-7 business days</SelectItem>
                                            <SelectItem value="7">7-10 business days</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
