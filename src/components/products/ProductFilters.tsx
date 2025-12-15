'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import {
    CATEGORY_OPTIONS,
    COLOR_OPTIONS,
    SIZE_OPTIONS,
    FABRIC_OPTIONS,
    OCCASION_OPTIONS,
    formatPrice,
} from '@/lib/utils';

interface ProductFiltersProps {
    productCount: number;
}

export function ProductFilters({ productCount }: ProductFiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [priceRange, setPriceRange] = useState([0, 100000]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
    const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);

    const currentCategory = searchParams.get('category');
    const currentSubCategory = searchParams.get('sub_category');

    const updateFilter = (key: string, value: string | string[] | null) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value === null || (Array.isArray(value) && value.length === 0)) {
            params.delete(key);
        } else if (Array.isArray(value)) {
            params.set(key, value.join(','));
        } else {
            params.set(key, value);
        }
        router.push(`/products?${params.toString()}`);
    };

    const clearAllFilters = () => {
        setSelectedColors([]);
        setSelectedSizes([]);
        setSelectedFabrics([]);
        setSelectedOccasions([]);
        setPriceRange([0, 100000]);
        router.push('/products');
    };

    const activeFiltersCount =
        (currentCategory ? 1 : 0) +
        selectedColors.length +
        selectedSizes.length +
        selectedFabrics.length +
        selectedOccasions.length;

    const FilterContent = () => (
        <div className="space-y-6">
            {/* Active Filters */}
            {activeFiltersCount > 0 && (
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-700">
                            Active Filters ({activeFiltersCount})
                        </span>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearAllFilters}
                            className="text-amber-700 hover:text-amber-800"
                        >
                            Clear All
                        </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {currentCategory && (
                            <Badge variant="secondary" className="gap-1">
                                {CATEGORY_OPTIONS.find(c => c.slug === currentCategory)?.name}
                                <X
                                    className="h-3 w-3 cursor-pointer"
                                    onClick={() => updateFilter('category', null)}
                                />
                            </Badge>
                        )}
                    </div>
                </div>
            )}

            <Accordion type="multiple" defaultValue={['category', 'price', 'color']} className="w-full">
                {/* Category Filter */}
                <AccordionItem value="category">
                    <AccordionTrigger className="text-sm font-medium">
                        Category
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-2">
                            {CATEGORY_OPTIONS.map((category) => (
                                <label
                                    key={category.id}
                                    className="flex items-center gap-2 cursor-pointer"
                                >
                                    <Checkbox
                                        checked={currentCategory === category.slug}
                                        onCheckedChange={(checked) =>
                                            updateFilter('category', checked ? category.slug : null)
                                        }
                                    />
                                    <span className="text-sm text-gray-700">{category.name}</span>
                                </label>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Price Filter */}
                <AccordionItem value="price">
                    <AccordionTrigger className="text-sm font-medium">
                        Price Range
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="px-2 pt-2 pb-4">
                            <Slider
                                value={priceRange}
                                min={0}
                                max={100000}
                                step={1000}
                                onValueChange={setPriceRange}
                                className="mb-4"
                            />
                            <div className="flex items-center justify-between text-sm text-gray-600">
                                <span>{formatPrice(priceRange[0])}</span>
                                <span>{formatPrice(priceRange[1])}</span>
                            </div>
                            <Button
                                size="sm"
                                className="w-full mt-3 bg-amber-700 hover:bg-amber-800"
                                onClick={() => {
                                    updateFilter('minPrice', priceRange[0].toString());
                                    updateFilter('maxPrice', priceRange[1].toString());
                                }}
                            >
                                Apply
                            </Button>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Color Filter */}
                <AccordionItem value="color">
                    <AccordionTrigger className="text-sm font-medium">
                        Color
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-wrap gap-2">
                            {COLOR_OPTIONS.map((color) => (
                                <button
                                    key={color.name}
                                    onClick={() => {
                                        const newColors = selectedColors.includes(color.name)
                                            ? selectedColors.filter((c) => c !== color.name)
                                            : [...selectedColors, color.name];
                                        setSelectedColors(newColors);
                                        updateFilter('colors', newColors);
                                    }}
                                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColors.includes(color.name)
                                            ? 'border-amber-600 ring-2 ring-amber-200'
                                            : 'border-gray-300'
                                        }`}
                                    style={{ background: color.value }}
                                    title={color.name}
                                />
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Size Filter */}
                <AccordionItem value="size">
                    <AccordionTrigger className="text-sm font-medium">
                        Size
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-wrap gap-2">
                            {SIZE_OPTIONS.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => {
                                        const newSizes = selectedSizes.includes(size)
                                            ? selectedSizes.filter((s) => s !== size)
                                            : [...selectedSizes, size];
                                        setSelectedSizes(newSizes);
                                        updateFilter('sizes', newSizes);
                                    }}
                                    className={`px-3 py-1.5 text-sm rounded-md border transition-all ${selectedSizes.includes(size)
                                            ? 'border-amber-600 bg-amber-50 text-amber-700'
                                            : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Fabric Filter */}
                <AccordionItem value="fabric">
                    <AccordionTrigger className="text-sm font-medium">
                        Fabric
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-2">
                            {FABRIC_OPTIONS.slice(0, 8).map((fabric) => (
                                <label
                                    key={fabric}
                                    className="flex items-center gap-2 cursor-pointer"
                                >
                                    <Checkbox
                                        checked={selectedFabrics.includes(fabric)}
                                        onCheckedChange={(checked) => {
                                            const newFabrics = checked
                                                ? [...selectedFabrics, fabric]
                                                : selectedFabrics.filter((f) => f !== fabric);
                                            setSelectedFabrics(newFabrics);
                                            updateFilter('fabrics', newFabrics);
                                        }}
                                    />
                                    <span className="text-sm text-gray-700">{fabric}</span>
                                </label>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Occasion Filter */}
                <AccordionItem value="occasion">
                    <AccordionTrigger className="text-sm font-medium">
                        Occasion
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-2">
                            {OCCASION_OPTIONS.map((occasion) => (
                                <label
                                    key={occasion}
                                    className="flex items-center gap-2 cursor-pointer"
                                >
                                    <Checkbox
                                        checked={selectedOccasions.includes(occasion)}
                                        onCheckedChange={(checked) => {
                                            const newOccasions = checked
                                                ? [...selectedOccasions, occasion]
                                                : selectedOccasions.filter((o) => o !== occasion);
                                            setSelectedOccasions(newOccasions);
                                            updateFilter('occasions', newOccasions);
                                        }}
                                    />
                                    <span className="text-sm text-gray-700">{occasion}</span>
                                </label>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24 bg-white rounded-xl border p-5">
                    <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <SlidersHorizontal className="h-5 w-5" />
                        Filters
                    </h2>
                    <FilterContent />
                </div>
            </aside>

            {/* Mobile Filter Button */}
            <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button className="bg-amber-700 hover:bg-amber-800 shadow-lg gap-2">
                            <SlidersHorizontal className="h-4 w-4" />
                            Filters
                            {activeFiltersCount > 0 && (
                                <Badge variant="secondary" className="ml-1">
                                    {activeFiltersCount}
                                </Badge>
                            )}
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[300px] sm:w-[350px] overflow-y-auto">
                        <SheetHeader>
                            <SheetTitle className="flex items-center gap-2">
                                <SlidersHorizontal className="h-5 w-5" />
                                Filters ({productCount} products)
                            </SheetTitle>
                        </SheetHeader>
                        <div className="mt-6">
                            <FilterContent />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </>
    );
}
