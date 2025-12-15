import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/products/ProductDetailClient';
import { getProductBySlug, products } from '@/data/products';

interface ProductPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    return {
        title: product.meta_title || product.name,
        description: product.meta_description || product.short_description || product.description?.slice(0, 160),
        openGraph: {
            title: product.name,
            description: product.short_description || product.description?.slice(0, 160) || '',
            images: product.images.map((img) => ({
                url: img,
                width: 800,
                height: 1067,
                alt: product.name,
            })),
        },
    };
}

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    // Get related products (same category, excluding current product)
    const relatedProducts = products
        .filter((p) => p.category_id === product.category_id && p.id !== product.id)
        .slice(0, 4);

    return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
