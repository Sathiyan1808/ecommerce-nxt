'use client';

import Link from 'next/link';
import {
    TrendingUp,
    TrendingDown,
    ShoppingBag,
    Users,
    Package,
    IndianRupee,
    ArrowUpRight,
    MoreHorizontal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';

// Mock data for dashboard
const stats = [
    {
        title: 'Total Revenue',
        value: '₹12,45,890',
        change: '+12.5%',
        trend: 'up',
        icon: IndianRupee,
    },
    {
        title: 'Orders',
        value: '1,234',
        change: '+8.2%',
        trend: 'up',
        icon: ShoppingBag,
    },
    {
        title: 'Customers',
        value: '5,678',
        change: '+15.3%',
        trend: 'up',
        icon: Users,
    },
    {
        title: 'Products',
        value: '456',
        change: '-2.1%',
        trend: 'down',
        icon: Package,
    },
];

const recentOrders = [
    {
        id: 'ORD001234',
        customer: 'Priya Sharma',
        email: 'priya@example.com',
        product: 'Kanjivaram Silk Saree',
        amount: 15999,
        status: 'Delivered',
        date: '2024-12-14',
    },
    {
        id: 'ORD001235',
        customer: 'Rahul Verma',
        email: 'rahul@example.com',
        product: 'Royal Sherwani Set',
        amount: 24999,
        status: 'Processing',
        date: '2024-12-14',
    },
    {
        id: 'ORD001236',
        customer: 'Ananya Reddy',
        email: 'ananya@example.com',
        product: 'Designer Lehenga',
        amount: 35999,
        status: 'Shipped',
        date: '2024-12-13',
    },
    {
        id: 'ORD001237',
        customer: 'Vikram Singh',
        email: 'vikram@example.com',
        product: 'Cotton Kurta Set',
        amount: 2999,
        status: 'Pending',
        date: '2024-12-13',
    },
    {
        id: 'ORD001238',
        customer: 'Meera Patel',
        email: 'meera@example.com',
        product: 'Banarasi Silk Saree',
        amount: 18999,
        status: 'Delivered',
        date: '2024-12-12',
    },
];

const topProducts = [
    { name: 'Kanjivaram Silk Saree', sales: 145, revenue: 2174855 },
    { name: 'Banarasi Silk Saree', sales: 132, revenue: 2507868 },
    { name: 'Designer Lehenga', sales: 98, revenue: 3527802 },
    { name: 'Royal Sherwani', sales: 87, revenue: 2174613 },
];

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Welcome back! Here&apos;s your store overview.</p>
                </div>
                <Button className="bg-amber-600 hover:bg-amber-700">
                    <Package className="h-4 w-4 mr-2" />
                    Add Product
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="p-2 bg-amber-100 rounded-lg">
                                    <stat.icon className="h-5 w-5 text-amber-700" />
                                </div>
                                <span
                                    className={`flex items-center text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                        }`}
                                >
                                    {stat.trend === 'up' ? (
                                        <TrendingUp className="h-4 w-4 mr-1" />
                                    ) : (
                                        <TrendingDown className="h-4 w-4 mr-1" />
                                    )}
                                    {stat.change}
                                </span>
                            </div>
                            <div className="mt-4">
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                <p className="text-sm text-gray-500">{stat.title}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Recent Orders */}
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Recent Orders</CardTitle>
                        <Link href="/dashboard/orders">
                            <Button variant="ghost" size="sm">
                                View All
                                <ArrowUpRight className="h-4 w-4 ml-1" />
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Order</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentOrders.map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">{order.id}</TableCell>
                                        <TableCell>
                                            <div>
                                                <p className="font-medium">{order.customer}</p>
                                                <p className="text-xs text-gray-500">{order.email}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="max-w-[150px] truncate">
                                            {order.product}
                                        </TableCell>
                                        <TableCell>{formatPrice(order.amount)}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="secondary"
                                                className={
                                                    order.status === 'Delivered'
                                                        ? 'bg-green-100 text-green-700'
                                                        : order.status === 'Shipped'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : order.status === 'Processing'
                                                                ? 'bg-amber-100 text-amber-700'
                                                                : 'bg-gray-100 text-gray-700'
                                                }
                                            >
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Top Products */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Top Products</CardTitle>
                        <Link href="/dashboard/products">
                            <Button variant="ghost" size="sm">
                                View All
                                <ArrowUpRight className="h-4 w-4 ml-1" />
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {topProducts.map((product, index) => (
                            <div
                                key={product.name}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 bg-amber-100 text-amber-700 rounded-full text-sm font-bold">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm line-clamp-1">
                                            {product.name}
                                        </p>
                                        <p className="text-xs text-gray-500">{product.sales} sales</p>
                                    </div>
                                </div>
                                <p className="font-semibold text-gray-900 text-sm">
                                    {formatPrice(product.revenue)}
                                </p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid gap-4 md:grid-cols-4">
                <Link href="/dashboard/products/new">
                    <Card className="hover:border-amber-300 transition-colors cursor-pointer">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <Package className="h-5 w-5 text-green-700" />
                            </div>
                            <div>
                                <p className="font-medium">Add Product</p>
                                <p className="text-xs text-gray-500">Create new listing</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/orders">
                    <Card className="hover:border-amber-300 transition-colors cursor-pointer">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <ShoppingBag className="h-5 w-5 text-blue-700" />
                            </div>
                            <div>
                                <p className="font-medium">Process Orders</p>
                                <p className="text-xs text-gray-500">5 pending orders</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/coupons">
                    <Card className="hover:border-amber-300 transition-colors cursor-pointer">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <Badge className="h-5 w-5 text-purple-700" />
                            </div>
                            <div>
                                <p className="font-medium">Create Coupon</p>
                                <p className="text-xs text-gray-500">Discount codes</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/analytics">
                    <Card className="hover:border-amber-300 transition-colors cursor-pointer">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="p-2 bg-amber-100 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-amber-700" />
                            </div>
                            <div>
                                <p className="font-medium">View Analytics</p>
                                <p className="text-xs text-gray-500">Sales reports</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    );
}
