'use client';

import { useState } from 'react';
import {
    Plus,
    Search,
    MoreHorizontal,
    Edit,
    Trash2,
    Copy,
    Tag,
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
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

// Mock coupons data
const couponsData = [
    {
        id: '1',
        code: 'FIRST10',
        type: 'Percentage',
        value: 10,
        minOrder: 1000,
        maxDiscount: 500,
        usageLimit: 100,
        usedCount: 45,
        startDate: '2024-12-01',
        endDate: '2024-12-31',
        status: 'Active',
    },
    {
        id: '2',
        code: 'ETHNIC20',
        type: 'Percentage',
        value: 20,
        minOrder: 5000,
        maxDiscount: 2000,
        usageLimit: 50,
        usedCount: 23,
        startDate: '2024-12-01',
        endDate: '2024-12-31',
        status: 'Active',
    },
    {
        id: '3',
        code: 'FLAT500',
        type: 'Fixed',
        value: 500,
        minOrder: 2999,
        maxDiscount: 500,
        usageLimit: 200,
        usedCount: 150,
        startDate: '2024-11-15',
        endDate: '2025-01-15',
        status: 'Active',
    },
    {
        id: '4',
        code: 'NEWYEAR25',
        type: 'Percentage',
        value: 25,
        minOrder: 10000,
        maxDiscount: 5000,
        usageLimit: 100,
        usedCount: 0,
        startDate: '2024-12-25',
        endDate: '2025-01-05',
        status: 'Scheduled',
    },
    {
        id: '5',
        code: 'DIWALI50',
        type: 'Percentage',
        value: 50,
        minOrder: 15000,
        maxDiscount: 7500,
        usageLimit: 50,
        usedCount: 50,
        startDate: '2024-10-15',
        endDate: '2024-11-15',
        status: 'Expired',
    },
];

export default function CouponsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const filteredCoupons = couponsData.filter((coupon) =>
        coupon.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const copyCode = (code: string) => {
        navigator.clipboard.writeText(code);
        toast.success(`Copied ${code} to clipboard`);
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Coupons</h1>
                    <p className="text-gray-500">Create and manage discount codes</p>
                </div>
                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-amber-600 hover:bg-amber-700">
                            <Plus className="h-4 w-4 mr-2" />
                            Create Coupon
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>Create New Coupon</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 mt-4">
                            <div>
                                <label className="text-sm font-medium">Coupon Code</label>
                                <Input placeholder="e.g., SUMMER25" className="mt-1" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium">Discount Type</label>
                                    <Select defaultValue="percentage">
                                        <SelectTrigger className="mt-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="percentage">Percentage</SelectItem>
                                            <SelectItem value="fixed">Fixed Amount</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Value</label>
                                    <Input type="number" placeholder="10" className="mt-1" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium">Min Order</label>
                                    <Input type="number" placeholder="1000" className="mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">Max Discount</label>
                                    <Input type="number" placeholder="500" className="mt-1" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium">Start Date</label>
                                    <Input type="date" className="mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium">End Date</label>
                                    <Input type="date" className="mt-1" />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Usage Limit</label>
                                <Input type="number" placeholder="100" className="mt-1" />
                            </div>
                            <Button className="w-full bg-amber-600 hover:bg-amber-700">
                                Create Coupon
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-lg">
                            <Tag className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">
                                {couponsData.filter((c) => c.status === 'Active').length}
                            </p>
                            <p className="text-gray-500">Active Coupons</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-amber-100 rounded-lg">
                            <Tag className="h-6 w-6 text-amber-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">
                                {couponsData.reduce((acc, c) => acc + c.usedCount, 0)}
                            </p>
                            <p className="text-gray-500">Total Usage</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <Tag className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">
                                {couponsData.filter((c) => c.status === 'Scheduled').length}
                            </p>
                            <p className="text-gray-500">Scheduled</p>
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
                            placeholder="Search coupons..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Coupons Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Coupons ({filteredCoupons.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Code</TableHead>
                                <TableHead>Discount</TableHead>
                                <TableHead>Min Order</TableHead>
                                <TableHead>Usage</TableHead>
                                <TableHead>Validity</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredCoupons.map((coupon) => (
                                <TableRow key={coupon.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <code className="px-2 py-1 bg-gray-100 rounded font-mono text-sm">
                                                {coupon.code}
                                            </code>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-6 w-6"
                                                onClick={() => copyCode(coupon.code)}
                                            >
                                                <Copy className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {coupon.type === 'Percentage'
                                            ? `${coupon.value}% off`
                                            : formatPrice(coupon.value)}
                                        {coupon.maxDiscount && (
                                            <p className="text-xs text-gray-500">
                                                Max: {formatPrice(coupon.maxDiscount)}
                                            </p>
                                        )}
                                    </TableCell>
                                    <TableCell>{formatPrice(coupon.minOrder)}</TableCell>
                                    <TableCell>
                                        {coupon.usedCount}/{coupon.usageLimit}
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        <p>
                                            {new Date(coupon.startDate).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                            })}
                                            {' - '}
                                            {new Date(coupon.endDate).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                            })}
                                        </p>
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="secondary"
                                            className={
                                                coupon.status === 'Active'
                                                    ? 'bg-green-100 text-green-700'
                                                    : coupon.status === 'Scheduled'
                                                        ? 'bg-blue-100 text-blue-700'
                                                        : 'bg-gray-100 text-gray-700'
                                            }
                                        >
                                            {coupon.status}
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
                                                    <Edit className="h-4 w-4 mr-2" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Copy className="h-4 w-4 mr-2" />
                                                    Duplicate
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-600">
                                                    <Trash2 className="h-4 w-4 mr-2" />
                                                    Delete
                                                </DropdownMenuItem>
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
