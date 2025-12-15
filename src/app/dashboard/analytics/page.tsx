'use client';

import {
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    IndianRupee,
    ShoppingBag,
    Users,
    Package,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatPrice } from '@/lib/utils';

// Mock analytics data
const revenueData = [
    { month: 'Jan', revenue: 450000 },
    { month: 'Feb', revenue: 520000 },
    { month: 'Mar', revenue: 680000 },
    { month: 'Apr', revenue: 590000 },
    { month: 'May', revenue: 720000 },
    { month: 'Jun', revenue: 850000 },
    { month: 'Jul', revenue: 920000 },
    { month: 'Aug', revenue: 880000 },
    { month: 'Sep', revenue: 1050000 },
    { month: 'Oct', revenue: 1150000 },
    { month: 'Nov', revenue: 980000 },
    { month: 'Dec', revenue: 1245890 },
];

const categoryData = [
    { name: 'Women Sarees', sales: 45, revenue: 6750000 },
    { name: 'Women Dresses', sales: 28, revenue: 3920000 },
    { name: 'Men\'s Ethnic', sales: 18, revenue: 2520000 },
    { name: 'Kids Wear', sales: 9, revenue: 630000 },
];

const topCities = [
    { city: 'Mumbai', orders: 234, revenue: 3510000 },
    { city: 'Delhi', orders: 189, revenue: 2835000 },
    { city: 'Bangalore', orders: 145, revenue: 2175000 },
    { city: 'Hyderabad', orders: 123, revenue: 1845000 },
    { city: 'Chennai', orders: 98, revenue: 1470000 },
];

const stats = [
    {
        title: 'Total Revenue',
        value: '₹1,24,58,900',
        change: '+15.2%',
        trend: 'up',
        icon: IndianRupee,
        description: 'vs last month',
    },
    {
        title: 'Total Orders',
        value: '2,847',
        change: '+12.8%',
        trend: 'up',
        icon: ShoppingBag,
        description: 'vs last month',
    },
    {
        title: 'New Customers',
        value: '567',
        change: '+8.4%',
        trend: 'up',
        icon: Users,
        description: 'vs last month',
    },
    {
        title: 'Avg Order Value',
        value: '₹4,375',
        change: '-2.1%',
        trend: 'down',
        icon: Package,
        description: 'vs last month',
    },
];

export default function AnalyticsPage() {
    const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
                    <p className="text-gray-500">Track your store performance</p>
                </div>
                <Select defaultValue="30">
                    <SelectTrigger className="w-40">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="7">Last 7 days</SelectItem>
                        <SelectItem value="30">Last 30 days</SelectItem>
                        <SelectItem value="90">Last 90 days</SelectItem>
                        <SelectItem value="365">Last year</SelectItem>
                    </SelectContent>
                </Select>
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
                                        <ArrowUpRight className="h-4 w-4 mr-1" />
                                    ) : (
                                        <ArrowDownRight className="h-4 w-4 mr-1" />
                                    )}
                                    {stat.change}
                                </span>
                            </div>
                            <div className="mt-4">
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                <p className="text-sm text-gray-500">
                                    {stat.title} <span className="text-gray-400">({stat.description})</span>
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Revenue Chart */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Monthly Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-64 flex items-end gap-2">
                            {revenueData.map((data) => (
                                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                                    <div
                                        className="w-full bg-amber-200 rounded-t-sm hover:bg-amber-300 transition-colors cursor-pointer relative group"
                                        style={{
                                            height: `${(data.revenue / maxRevenue) * 100}%`,
                                            minHeight: '20px',
                                        }}
                                    >
                                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                            {formatPrice(data.revenue)}
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-500">{data.month}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Category Distribution */}
                <Card>
                    <CardHeader>
                        <CardTitle>Sales by Category</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {categoryData.map((cat) => (
                            <div key={cat.name}>
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium">{cat.name}</span>
                                    <span className="text-sm text-gray-500">{cat.sales}%</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-amber-500 rounded-full"
                                        style={{ width: `${cat.sales}%` }}
                                    />
                                </div>
                                <p className="text-xs text-gray-400 mt-1">
                                    {formatPrice(cat.revenue)} revenue
                                </p>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Top Cities */}
                <Card>
                    <CardHeader>
                        <CardTitle>Top Cities</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {topCities.map((city, index) => (
                                <div
                                    key={city.city}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="flex items-center justify-center w-8 h-8 bg-amber-100 text-amber-700 rounded-full text-sm font-bold">
                                            {index + 1}
                                        </span>
                                        <div>
                                            <p className="font-medium text-gray-900">{city.city}</p>
                                            <p className="text-xs text-gray-500">{city.orders} orders</p>
                                        </div>
                                    </div>
                                    <p className="font-semibold text-gray-900">
                                        {formatPrice(city.revenue)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Performance Indicators */}
            <Card>
                <CardHeader>
                    <CardTitle>Key Performance Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-green-600">92%</p>
                            <p className="text-sm text-gray-500">Delivery Success Rate</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-amber-600">4.8</p>
                            <p className="text-sm text-gray-500">Avg Customer Rating</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-blue-600">2.3 days</p>
                            <p className="text-sm text-gray-500">Avg Processing Time</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-purple-600">18%</p>
                            <p className="text-sm text-gray-500">Return Rate</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
