import { Suspense } from 'react';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters } from '@/components/products/ProductFilters';
import { filterProducts, categories } from '@/data/products';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';

interface ProductsPageProps {
    searchParams: Promise<{
        category?: string;
        sub_category?: string;
        minPrice?: string;
        maxPrice?: string;
        colors?: string;
        sizes?: string;
        fabrics?: string;
        occasions?: string;
        search?: string;
        sort?: string;
    }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
    const params = await searchParams;

    // Parse filters from URL
    const filters = {
        category: params.category,
        subCategory: params.sub_category,
        minPrice: params.minPrice ? parseInt(params.minPrice) : undefined,
        maxPrice: params.maxPrice ? parseInt(params.maxPrice) : undefined,
        colors: params.colors?.split(',').filter(Boolean),
        sizes: params.sizes?.split(',').filter(Boolean),
        fabrics: params.fabrics?.split(',').filter(Boolean),
        occasions: params.occasions?.split(',').filter(Boolean),
        search: params.search,
    };

    // Filter products
    let products = filterProducts(filters);

    // Sort products
    if (params.sort) {
        switch (params.sort) {
            case 'price_asc':
                products = [...products].sort((a, b) => a.price - b.price);
                break;
            case 'price_desc':
                products = [...products].sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                products = [...products].sort(
                    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                );
                break;
        }
    }

    // Get current category name for header
    const currentCategory = filters.category
        ? categories.find((c) => c.slug === filters.category)
        : null;

    const pageTitle = currentCategory
        ? currentCategory.name
        : filters.search
            ? `Search: "${filters.search}"`
            : 'All Products';

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Page Header */}
            <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 py-8 border-b">
                <div className="container mx-auto px-4">
                    <nav className="text-sm text-gray-500 mb-2">
                        <a href="/" className="hover:text-amber-700">Home</a>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900">{pageTitle}</span>
                    </nav>
                    <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
                        {pageTitle}
                    </h1>
                    <p className="text-gray-600 mt-1">
                        {products.length} products found
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex gap-8">
                    {/* Filters Sidebar */}
                    <Suspense fallback={<div className="hidden lg:block w-64" />}>
                        <ProductFilters productCount={products.length} />
                    </Suspense>

                    {/* Products Grid */}
                    <div className="flex-1">
                        {/* Sort & View Options */}
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-sm text-gray-600 hidden md:block">
                                Showing {products.length} results
                            </p>
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-600">Sort by:</span>
                                <Select defaultValue={params.sort || 'featured'}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Sort by" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="featured">Featured</SelectItem>
                                        <SelectItem value="newest">Newest First</SelectItem>
                                        <SelectItem value="price_asc">Price: Low to High</SelectItem>
                                        <SelectItem value="price_desc">Price: High to Low</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Products */}
                        {products.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="text-gray-400 mb-4">
                                    <svg
                                        className="w-16 h-16 mx-auto"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">
                                    No products found
                                </h3>
                                <p className="text-gray-500">
                                    Try adjusting your filters or search criteria
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
