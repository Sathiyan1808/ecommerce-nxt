'use client';

import { useState } from 'react';
import {
    Search,
    MoreHorizontal,
    Mail,
    Phone,
    MapPin,
    ShoppingBag,
    Download,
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatPrice } from '@/lib/utils';

// Mock customers data
const customersData = [
    {
        id: 'CUS001',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 98765 43210',
        city: 'Mumbai',
        orders: 12,
        totalSpent: 125999,
        lastOrder: '2024-12-14',
        status: 'Active',
    },
    {
        id: 'CUS002',
        name: 'Rahul Verma',
        email: 'rahul@example.com',
        phone: '+91 98765 43211',
        city: 'Delhi',
        orders: 8,
        totalSpent: 89999,
        lastOrder: '2024-12-14',
        status: 'Active',
    },
    {
        id: 'CUS003',
        name: 'Ananya Reddy',
        email: 'ananya@example.com',
        phone: '+91 98765 43212',
        city: 'Hyderabad',
        orders: 15,
        totalSpent: 245999,
        lastOrder: '2024-12-13',
        status: 'VIP',
    },
    {
        id: 'CUS004',
        name: 'Vikram Singh',
        email: 'vikram@example.com',
        phone: '+91 98765 43213',
        city: 'Jaipur',
        orders: 3,
        totalSpent: 15999,
        lastOrder: '2024-12-13',
        status: 'Active',
    },
    {
        id: 'CUS005',
        name: 'Meera Patel',
        email: 'meera@example.com',
        phone: '+91 98765 43214',
        city: 'Ahmedabad',
        orders: 6,
        totalSpent: 54999,
        lastOrder: '2024-12-12',
        status: 'Active',
    },
    {
        id: 'CUS006',
        name: 'Arjun Kumar',
        email: 'arjun@example.com',
        phone: '+91 98765 43215',
        city: 'Chennai',
        orders: 1,
        totalSpent: 12999,
        lastOrder: '2024-12-11',
        status: 'New',
    },
];

export default function CustomersPage() {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCustomers = customersData.filter(
        (customer) =>
            customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            customer.city.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalCustomers = customersData.length;
    const vipCustomers = customersData.filter((c) => c.status === 'VIP').length;
    const totalRevenue = customersData.reduce((acc, c) => acc + c.totalSpent, 0);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
                    <p className="text-gray-500">Manage your customer relationships</p>
                </div>
                <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <ShoppingBag className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{totalCustomers}</p>
                                <p className="text-gray-500">Total Customers</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-100 rounded-lg">
                                <Badge className="h-6 w-6 text-amber-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{vipCustomers}</p>
                                <p className="text-gray-500">VIP Customers</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-green-100 rounded-lg">
                                <ShoppingBag className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{formatPrice(totalRevenue)}</p>
                                <p className="text-gray-500">Total Revenue</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <Card>
                <CardContent className="p-4">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            placeholder="Search customers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Customers Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Customers ({filteredCustomers.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Orders</TableHead>
                                <TableHead>Total Spent</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredCustomers.map((customer) => (
                                <TableRow key={customer.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarFallback className="bg-amber-100 text-amber-700">
                                                    {customer.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{customer.name}</p>
                                                <p className="text-xs text-gray-500">{customer.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Mail className="h-3 w-3 mr-2" />
                                                {customer.email}
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <Phone className="h-3 w-3 mr-2" />
                                                {customer.phone}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center text-gray-600">
                                            <MapPin className="h-4 w-4 mr-1" />
                                            {customer.city}
                                        </div>
                                    </TableCell>
                                    <TableCell>{customer.orders} orders</TableCell>
                                    <TableCell className="font-medium">
                                        {formatPrice(customer.totalSpent)}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="secondary"
                                            className={
                                                customer.status === 'VIP'
                                                    ? 'bg-amber-100 text-amber-700'
                                                    : customer.status === 'New'
                                                        ? 'bg-blue-100 text-blue-700'
                                                        : 'bg-green-100 text-green-700'
                                            }
                                        >
                                            {customer.status}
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
                                                <DropdownMenuItem>View Profile</DropdownMenuItem>
                                                <DropdownMenuItem>View Orders</DropdownMenuItem>
                                                <DropdownMenuItem>Send Email</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
