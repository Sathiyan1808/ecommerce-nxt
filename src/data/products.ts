import type { Product, Category } from '@/types/database';

export const categories: Category[] = [
    {
        id: '1',
        name: 'Women Sarees',
        slug: 'women-sarees',
        description: 'Exquisite collection of traditional and contemporary sarees',
        image_url: '/images/product_saree_1_1765690533690.png',
        parent_id: null,
        sort_order: 1,
        created_at: new Date().toISOString(),
    },
    {
        id: '2',
        name: 'Women Dresses',
        slug: 'women-dresses',
        description: 'Elegant ethnic dresses for every occasion',
        image_url: '/images/product_lehenga_1_1765690564874.png',
        parent_id: null,
        sort_order: 2,
        created_at: new Date().toISOString(),
    },
    {
        id: '3',
        name: "Men's Ethnic",
        slug: 'men-wear',
        description: 'Premium ethnic wear for the modern gentleman',
        image_url: '/images/product_kurta_1_1765690582381.png',
        parent_id: null,
        sort_order: 3,
        created_at: new Date().toISOString(),
    },
    {
        id: '4',
        name: 'Kids Wear',
        slug: 'kids-wear',
        description: 'Adorable ethnic outfits for little ones',
        image_url: '/images/product_kurta_1_1765690582381.png',
        parent_id: null,
        sort_order: 4,
        created_at: new Date().toISOString(),
    },
];

export const products: Product[] = [
    {
        id: '1',
        name: 'Royal Red Kanjivaram Silk Saree',
        slug: 'royal-red-kanjivaram-silk-saree',
        description: 'This exquisite Kanjivaram silk saree features intricate gold zari work with traditional temple border design. Handwoven by master weavers from Tamil Nadu, this saree is perfect for weddings and special occasions. The rich red color symbolizes prosperity and celebration.',
        short_description: 'Handwoven Kanjivaram silk with gold zari border',
        price: 45999,
        compare_price: 55999,
        sku: 'SREE-KAN-001',
        category_id: '1',
        sub_category: 'Kanjivaram',
        fabric: 'Silk',
        color: ['Red', 'Gold'],
        sizes: ['Free Size'],
        occasion: ['Wedding', 'Festive', 'Ceremony'],
        stock: 15,
        images: [
            '/images/product_saree_1_1765690533690.png',
            '/images/hero_saree_1_1765690477476.png',
        ],
        featured: true,
        is_active: true,
        meta_title: 'Royal Red Kanjivaram Silk Saree | Ethnic Elegance',
        meta_description: 'Shop authentic Kanjivaram silk saree with intricate gold zari work',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '2',
        name: 'Royal Purple Banarasi Silk Saree',
        slug: 'royal-purple-banarasi-silk-saree',
        description: 'A stunning Banarasi silk saree featuring intricate silver zari work with traditional motifs. This timeless piece is woven by skilled artisans from Varanasi, making it perfect for weddings and special celebrations. The deep purple color adds a regal touch to your ensemble.',
        short_description: 'Authentic Banarasi silk with silver zari weaving',
        price: 38999,
        compare_price: 48999,
        sku: 'SREE-BAN-001',
        category_id: '1',
        sub_category: 'Banarasi',
        fabric: 'Silk',
        color: ['Purple', 'Silver'],
        sizes: ['Free Size'],
        occasion: ['Wedding', 'Party', 'Reception'],
        stock: 12,
        images: [
            '/images/product_saree_2_1765690549123.png',
            '/images/hero_saree_2_1765690492609.png',
        ],
        featured: true,
        is_active: true,
        meta_title: 'Royal Purple Banarasi Silk Saree | Ethnic Elegance',
        meta_description: 'Shop authentic Banarasi silk saree with silver zari work',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '3',
        name: 'Bridal Pink Lehenga Choli Set',
        slug: 'bridal-pink-lehenga-choli-set',
        description: 'This breathtaking bridal lehenga features heavy gold embroidery with intricate sequin work. The stunning pink color and traditional craftsmanship make it perfect for your special day. Includes lehenga, choli, and matching dupatta.',
        short_description: 'Heavy embroidered bridal lehenga with dupatta',
        price: 75999,
        compare_price: 95999,
        sku: 'DRS-LEH-001',
        category_id: '2',
        sub_category: 'Lehenga',
        fabric: 'Silk',
        color: ['Pink', 'Gold'],
        sizes: ['S', 'M', 'L', 'XL'],
        occasion: ['Bridal', 'Wedding', 'Sangeet'],
        stock: 8,
        images: [
            '/images/product_lehenga_1_1765690564874.png',
        ],
        featured: true,
        is_active: true,
        meta_title: 'Bridal Pink Lehenga Choli Set | Ethnic Elegance',
        meta_description: 'Shop stunning bridal lehenga with heavy embroidery',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '4',
        name: 'Navy Blue Silk Kurta Pajama Set',
        slug: 'navy-blue-silk-kurta-pajama-set',
        description: 'An elegant navy blue silk kurta pajama set featuring subtle gold embroidery on the collar and cuffs. This sophisticated ensemble is perfect for festive occasions and celebrations. Made from premium silk fabric for ultimate comfort and style.',
        short_description: 'Premium silk kurta with gold embroidery details',
        price: 12999,
        compare_price: 16999,
        sku: 'MEN-KUR-001',
        category_id: '3',
        sub_category: 'Kurta',
        fabric: 'Silk',
        color: ['Navy', 'Gold'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        occasion: ['Festive', 'Party', 'Wedding'],
        stock: 25,
        images: [
            '/images/product_kurta_1_1765690582381.png',
            '/images/hero_men_ethnic_1765690509915.png',
        ],
        featured: true,
        is_active: true,
        meta_title: 'Navy Blue Silk Kurta Pajama | Ethnic Elegance',
        meta_description: 'Shop elegant silk kurta pajama set for men',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '5',
        name: 'Emerald Green Kanjivaram Saree',
        slug: 'emerald-green-kanjivaram-saree',
        description: 'This magnificent Kanjivaram saree in emerald green features exquisite gold zari weaving with peacock motifs. A masterpiece of South Indian craftsmanship, perfect for weddings and traditional ceremonies.',
        short_description: 'Traditional Kanjivaram with peacock motifs',
        price: 52999,
        compare_price: 62999,
        sku: 'SREE-KAN-002',
        category_id: '1',
        sub_category: 'Kanjivaram',
        fabric: 'Silk',
        color: ['Green', 'Gold'],
        sizes: ['Free Size'],
        occasion: ['Wedding', 'Festive', 'Ceremony'],
        stock: 10,
        images: [
            '/images/product_saree_1_1765690533690.png',
        ],
        featured: false,
        is_active: true,
        meta_title: 'Emerald Green Kanjivaram Saree | Ethnic Elegance',
        meta_description: 'Shop traditional Kanjivaram saree with peacock motifs',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '6',
        name: 'Cream Silk Sherwani with Stole',
        slug: 'cream-silk-sherwani-stole',
        description: 'A regal cream silk sherwani with intricate gold embroidery, perfect for grooms and wedding celebrations. Features a mandarin collar and comes with a matching stole and churidar.',
        short_description: 'Premium wedding sherwani with gold embroidery',
        price: 45999,
        compare_price: 55999,
        sku: 'MEN-SHR-001',
        category_id: '3',
        sub_category: 'Sherwani',
        fabric: 'Silk',
        color: ['Beige', 'Gold'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        occasion: ['Wedding', 'Reception', 'Ceremony'],
        stock: 15,
        images: [
            '/images/hero_men_ethnic_1765690509915.png',
        ],
        featured: true,
        is_active: true,
        meta_title: 'Cream Silk Sherwani | Ethnic Elegance',
        meta_description: 'Shop premium sherwani for weddings and celebrations',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '7',
        name: 'Maroon Anarkali Suit Set',
        slug: 'maroon-anarkali-suit-set',
        description: 'A stunning maroon Anarkali suit with heavy embroidery and mirror work. This floor-length ensemble includes the kurta, bottom, and dupatta - perfect for festive celebrations.',
        short_description: 'Heavy embroidered floor-length Anarkali',
        price: 28999,
        compare_price: 35999,
        sku: 'DRS-ANK-001',
        category_id: '2',
        sub_category: 'Anarkali',
        fabric: 'Georgette',
        color: ['Maroon', 'Gold'],
        sizes: ['S', 'M', 'L', 'XL'],
        occasion: ['Festive', 'Party', 'Mehendi'],
        stock: 18,
        images: [
            '/images/product_lehenga_1_1765690564874.png',
        ],
        featured: true,
        is_active: true,
        meta_title: 'Maroon Anarkali Suit Set | Ethnic Elegance',
        meta_description: 'Shop elegant Anarkali suit for festive occasions',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '8',
        name: 'Golden Chanderi Silk Saree',
        slug: 'golden-chanderi-silk-saree',
        description: 'A beautiful Chanderi silk saree in golden yellow with delicate zari work. Lightweight and elegant, perfect for office celebrations and casual festive wear.',
        short_description: 'Lightweight Chanderi silk with subtle zari',
        price: 18999,
        compare_price: 24999,
        sku: 'SREE-CHN-001',
        category_id: '1',
        sub_category: 'Chanderi',
        fabric: 'Silk',
        color: ['Yellow', 'Gold'],
        sizes: ['Free Size'],
        occasion: ['Office', 'Casual', 'Festive'],
        stock: 22,
        images: [
            '/images/product_saree_2_1765690549123.png',
        ],
        featured: false,
        is_active: true,
        meta_title: 'Golden Chanderi Silk Saree | Ethnic Elegance',
        meta_description: 'Shop lightweight Chanderi silk saree for every occasion',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
];

export const heroSlides = [
    {
        id: 1,
        image: '/images/hero_saree_1_1765690477476.png',
        title: 'Timeless Elegance',
        subtitle: 'Kanjivaram Collection',
        description: 'Discover the finest handwoven silk sarees from South India',
        cta: 'Shop Sarees',
        link: '/products?category=women-sarees',
    },
    {
        id: 2,
        image: '/images/hero_saree_2_1765690492609.png',
        title: 'Royal Heritage',
        subtitle: 'Banarasi Weaves',
        description: 'Exquisite zari work from the looms of Varanasi',
        cta: 'Explore Collection',
        link: '/products?category=women-sarees&sub_category=Banarasi',
    },
    {
        id: 3,
        image: '/images/hero_men_ethnic_1765690509915.png',
        title: "Groom's Collection",
        subtitle: 'Wedding Season',
        description: 'Premium sherwanis and kurtas for the modern groom',
        cta: 'Shop Men',
        link: '/products?category=men-wear',
    },
];

export const sizeChart = {
    women: [
        { size: 'XS', bust: '32', waist: '26', hip: '35' },
        { size: 'S', bust: '34', waist: '28', hip: '37' },
        { size: 'M', bust: '36', waist: '30', hip: '39' },
        { size: 'L', bust: '38', waist: '32', hip: '41' },
        { size: 'XL', bust: '40', waist: '34', hip: '43' },
        { size: 'XXL', bust: '42', waist: '36', hip: '45' },
    ],
    men: [
        { size: 'S', chest: '38', waist: '32', length: '28' },
        { size: 'M', chest: '40', waist: '34', length: '29' },
        { size: 'L', chest: '42', waist: '36', length: '30' },
        { size: 'XL', chest: '44', waist: '38', length: '31' },
        { size: 'XXL', chest: '46', waist: '40', length: '32' },
    ],
    saree: [
        { size: 'Free Size', length: '5.5 meters', blouse: '0.8 meters' },
    ],
};

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
    return products.filter((p) => p.featured);
}

export function getProductsByCategory(categorySlug: string): Product[] {
    const category = categories.find((c) => c.slug === categorySlug);
    if (!category) return products;
    return products.filter((p) => p.category_id === category.id);
}

export function filterProducts(filters: {
    category?: string;
    subCategory?: string;
    minPrice?: number;
    maxPrice?: number;
    colors?: string[];
    sizes?: string[];
    fabrics?: string[];
    occasions?: string[];
    search?: string;
}): Product[] {
    let filtered = [...products];

    if (filters.category) {
        const category = categories.find((c) => c.slug === filters.category);
        if (category) {
            filtered = filtered.filter((p) => p.category_id === category.id);
        }
    }

    if (filters.subCategory) {
        filtered = filtered.filter((p) => p.sub_category === filters.subCategory);
    }

    if (filters.minPrice !== undefined) {
        filtered = filtered.filter((p) => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
        filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
    }

    if (filters.colors && filters.colors.length > 0) {
        filtered = filtered.filter((p) =>
            p.color.some((c) => filters.colors!.includes(c))
        );
    }

    if (filters.sizes && filters.sizes.length > 0) {
        filtered = filtered.filter((p) =>
            p.sizes.some((s) => filters.sizes!.includes(s))
        );
    }

    if (filters.fabrics && filters.fabrics.length > 0) {
        filtered = filtered.filter((p) => filters.fabrics!.includes(p.fabric || ''));
    }

    if (filters.occasions && filters.occasions.length > 0) {
        filtered = filtered.filter((p) =>
            p.occasion.some((o) => filters.occasions!.includes(o))
        );
    }

    if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
            (p) =>
                p.name.toLowerCase().includes(searchLower) ||
                p.description?.toLowerCase().includes(searchLower) ||
                p.sub_category?.toLowerCase().includes(searchLower)
        );
    }

    return filtered;
}
