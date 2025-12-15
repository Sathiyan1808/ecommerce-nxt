'use client';

import { useState } from 'react';
import {
    Search,
    Filter,
    MoreHorizontal,
    Eye,
    Truck,
    Download,
    CheckCircle,
    XCircle,
    Clock,
    Package,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatPrice } from '@/lib/utils';

// Mock orders data
const ordersData = [
    {
        id: 'ORD001234',
        customer: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 98765 43210',
        items: 2,
        total: 15999,
        status: 'Delivered',
        payment: 'Paid',
        date: '2024-12-14T10:30:00',
        address: 'Mumbai, Maharashtra',
    },
    {
        id: 'ORD001235',
        customer: 'Rahul Verma',
        email: 'rahul@example.com',
        phone: '+91 98765 43211',
        items: 1,
        total: 24999,
        status: 'Processing',
        payment: 'Paid',
        date: '2024-12-14T09:15:00',
        address: 'Delhi, Delhi',
    },
    {
        id: 'ORD001236',
        customer: 'Ananya Reddy',
        email: 'ananya@example.com',
        phone: '+91 98765 43212',
        items: 3,
        total: 35999,
        status: 'Shipped',
        payment: 'Paid',
        date: '2024-12-13T16:45:00',
        address: 'Hyderabad, Telangana',
    },
    {
        id: 'ORD001237',
        customer: 'Vikram Singh',
        email: 'vikram@example.com',
        phone: '+91 98765 43213',
        items: 1,
        total: 2999,
        status: 'Pending',
        payment: 'COD',
        date: '2024-12-13T14:20:00',
        address: 'Jaipur, Rajasthan',
    },
    {
        id: 'ORD001238',
        customer: 'Meera Patel',
        email: 'meera@example.com',
        phone: '+91 98765 43214',
        items: 2,
        total: 18999,
        status: 'Delivered',
        payment: 'Paid',
        date: '2024-12-12T11:30:00',
        address: 'Ahmedabad, Gujarat',
    },
    {
        id: 'ORD001239',
        customer: 'Arjun Kumar',
        email: 'arjun@example.com',
        phone: '+91 98765 43215',
        items: 1,
        total: 12999,
        status: 'Cancelled',
        payment: 'Refunded',
        date: '2024-12-11T09:00:00',
        address: 'Chennai, Tamil Nadu',
    },
];

const statusIcons = {
    Pending: Clock,
    Processing: Package,
    Shipped: Truck,
    Delivered: CheckCircle,
    Cancelled: XCircle,
};

const statusColors = {
    Pending: 'bg-gray-100 text-gray-700',
    Processing: 'bg-amber-100 text-amber-700',
    Shipped: 'bg-blue-100 text-blue-700',
    Delivered: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
};

export default function OrdersPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredOrders = ordersData.filter((order) => {
        const matchesSearch =
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus =
            statusFilter === 'all' || order.status.toLowerCase() === statusFilter.toLowerCase();
        return matchesSearch && matchesStatus;
    });

    const orderStats = [
        { label: 'Total Orders', value: ordersData.length, color: 'text-gray-900' },
        { label: 'Pending', value: ordersData.filter((o) => o.status === 'Pending').length, color: 'text-gray-600' },
        { label: 'Processing', value: ordersData.filter((o) => o.status === 'Processing').length, color: 'text-amber-600' },
        { label: 'Shipped', value: ordersData.filter((o) => o.status === 'Shipped').length, color: 'text-blue-600' },
        { label: 'Delivered', value: ordersData.filter((o) => o.status === 'Delivered').length, color: 'text-green-600' },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
                    <p className="text-gray-500">Manage and track customer orders</p>
                </div>
                <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Orders
                </Button>
            </div>

            {/* Order Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {orderStats.map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="p-4 text-center">
                            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search by order ID or customer..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full md:w-48">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="processing">Processing</SelectItem>
                                <SelectItem value="shipped">Shipped</SelectItem>
                                <SelectItem value="delivered">Delivered</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="outline">
                            <Filter className="h-4 w-4 mr-2" />
                            Date Range
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Orders Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Orders ({filteredOrders.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Items</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Payment</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredOrders.map((order) => {
                                const StatusIcon = statusIcons[order.status as keyof typeof statusIcons];
                                return (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">{order.id}</TableCell>
                                        <TableCell>
                                            <div>
                                                <p className="font-medium">{order.customer}</p>
                                                <p className="text-xs text-gray-500">{order.address}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-gray-500">
                                            {new Date(order.date).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                            })}
                                        </TableCell>
                                        <TableCell>{order.items} items</TableCell>
                                        <TableCell className="font-medium">
                                            {formatPrice(order.total)}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="secondary"
                                                className={
                                                    order.payment === 'Paid'
                                                        ? 'bg-green-100 text-green-700'
                                                        : order.payment === 'Refunded'
                                                            ? 'bg-red-100 text-red-700'
                                                            : 'bg-amber-100 text-amber-700'
                                                }
                                            >
                                                {order.payment}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="secondary"
                                                className={statusColors[order.status as keyof typeof statusColors]}
                                            >
                                                <StatusIcon className="h-3 w-3 mr-1" />
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>
                                                        <Eye className="h-4 w-4 mr-2" />
                                                        View Details
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem>Mark as Processing</DropdownMenuItem>
                                                    <DropdownMenuItem>Mark as Shipped</DropdownMenuItem>
                                                    <DropdownMenuItem>Mark as Delivered</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-red-600">
                                                        Cancel Order
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
