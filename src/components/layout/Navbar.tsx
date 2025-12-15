'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Search,
    Heart,
    ShoppingBag,
    User,
    Menu,
    X,
    ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useCartStore, useWishlistStore } from '@/lib/store';
import { categories } from '@/data/products';

const navLinks = [
    {
        name: 'Women',
        href: '/products?category=women',
        children: [
            { name: 'All Women', href: '/products?category=women' },
            { name: 'Silk Sarees', href: '/products?category=women-sarees' },
            { name: 'Kanjivaram', href: '/products?category=women-sarees&sub_category=Kanjivaram' },
            { name: 'Banarasi', href: '/products?category=women-sarees&sub_category=Banarasi' },
            { name: 'Lehengas', href: '/products?category=women-dresses&sub_category=Lehenga' },
            { name: 'Anarkalis', href: '/products?category=women-dresses&sub_category=Anarkali' },
            { name: 'Gowns', href: '/products?category=women-dresses&sub_category=Gown' },
        ],
    },
    {
        name: 'Men',
        href: '/products?category=men-wear',
        children: [
            { name: 'All Men', href: '/products?category=men-wear' },
            { name: 'Kurtas', href: '/products?category=men-wear&sub_category=Kurta' },
            { name: 'Sherwanis', href: '/products?category=men-wear&sub_category=Sherwani' },
            { name: 'Nehru Jackets', href: '/products?category=men-wear&sub_category=Nehru Jacket' },
            { name: 'Indo-Western', href: '/products?category=men-wear&sub_category=Indo-Western' },
        ],
    },
    {
        name: 'Kids',
        href: '/products?category=kids-wear',
        children: [
            { name: 'All Kids', href: '/products?category=kids-wear' },
            { name: 'Boys', href: '/products?category=kids-wear&sub_category=Boys' },
            { name: 'Girls', href: '/products?category=kids-wear&sub_category=Girls' },
        ],
    },
    { name: 'New Arrivals', href: '/products?sort=newest' },
    { name: 'Wedding', href: '/products?occasion=Wedding' },
];

export function Navbar() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const pathname = usePathname();

    const cartItemCount = useCartStore((state) => state.getItemCount());
    const wishlistItems = useWishlistStore((state) => state.items);
    const openCart = useCartStore((state) => state.openCart);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            {/* Top Bar */}
            <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 text-white text-center py-2 text-sm">
                <p>✨ Free Shipping on orders above ₹2,999 | Use code FIRST10 for 10% off</p>
            </div>

            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Mobile Menu */}
                    <Sheet>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[300px] sm:w-[350px]">
                            <nav className="flex flex-col gap-4 mt-8">
                                <Link href="/" className="text-2xl font-serif font-bold text-amber-800">
                                    Ethnic Elegance
                                </Link>
                                <div className="relative mt-4">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search sarees, dresses..."
                                        className="pl-10"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <div className="flex flex-col gap-2 mt-4">
                                    {navLinks.map((link) => (
                                        <div key={link.name}>
                                            <Link
                                                href={link.href}
                                                className="flex items-center justify-between py-2 text-lg font-medium text-gray-700 hover:text-amber-700"
                                            >
                                                {link.name}
                                                {link.children && <ChevronDown className="h-4 w-4" />}
                                            </Link>
                                            {link.children && (
                                                <div className="pl-4 flex flex-col gap-1">
                                                    {link.children.map((child) => (
                                                        <Link
                                                            key={child.name}
                                                            href={child.href}
                                                            className="py-1 text-gray-600 hover:text-amber-700"
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>

                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <span className="text-xl md:text-2xl font-serif font-bold bg-gradient-to-r from-amber-800 via-amber-600 to-amber-800 bg-clip-text text-transparent">
                            Ethnic Elegance
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) =>
                            link.children ? (
                                <DropdownMenu key={link.name}>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            className={cn(
                                                'text-gray-700 hover:text-amber-700 hover:bg-amber-50',
                                                pathname.includes(link.href) && 'text-amber-700 bg-amber-50'
                                            )}
                                        >
                                            {link.name}
                                            <ChevronDown className="ml-1 h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="start" className="w-48">
                                        {link.children.map((child, index) => (
                                            <div key={child.name}>
                                                <DropdownMenuItem asChild>
                                                    <Link href={child.href} className="cursor-pointer">
                                                        {child.name}
                                                    </Link>
                                                </DropdownMenuItem>
                                                {index === 0 && <DropdownMenuSeparator />}
                                            </div>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            ) : (
                                <Link key={link.name} href={link.href}>
                                    <Button
                                        variant="ghost"
                                        className={cn(
                                            'text-gray-700 hover:text-amber-700 hover:bg-amber-50',
                                            pathname === link.href && 'text-amber-700 bg-amber-50'
                                        )}
                                    >
                                        {link.name}
                                    </Button>
                                </Link>
                            )
                        )}
                    </nav>

                    {/* Right Section */}
                    <div className="flex items-center gap-2">
                        {/* Search */}
                        <div className="hidden md:flex items-center relative">
                            {isSearchOpen ? (
                                <div className="flex items-center gap-2 absolute right-0 bg-white shadow-lg rounded-lg p-2">
                                    <Input
                                        placeholder="Search..."
                                        className="w-64"
                                        autoFocus
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && searchQuery) {
                                                window.location.href = `/products?search=${searchQuery}`;
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setIsSearchOpen(false)}
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            ) : (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setIsSearchOpen(true)}
                                    className="text-gray-600 hover:text-amber-700"
                                >
                                    <Search className="h-5 w-5" />
                                </Button>
                            )}
                        </div>

                        {/* Wishlist */}
                        <Link href="/wishlist">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="relative text-gray-600 hover:text-amber-700"
                            >
                                <Heart className="h-5 w-5" />
                                {wishlistItems.length > 0 && (
                                    <Badge
                                        variant="destructive"
                                        className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                                    >
                                        {wishlistItems.length}
                                    </Badge>
                                )}
                            </Button>
                        </Link>

                        {/* Cart */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative text-gray-600 hover:text-amber-700"
                            onClick={openCart}
                        >
                            <ShoppingBag className="h-5 w-5" />
                            {cartItemCount > 0 && (
                                <Badge
                                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-amber-600"
                                >
                                    {cartItemCount}
                                </Badge>
                            )}
                        </Button>

                        {/* User Menu */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-gray-600 hover:text-amber-700"
                                >
                                    <User className="h-5 w-5" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem asChild>
                                    <Link href="/login" className="cursor-pointer">
                                        Sign In
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/signup" className="cursor-pointer">
                                        Create Account
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/orders" className="cursor-pointer">
                                        My Orders
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/account" className="cursor-pointer">
                                        Account Settings
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>
        </header>
    );
}
