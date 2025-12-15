import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function getDiscountPercentage(price: number, comparePrice: number): number {
  if (!comparePrice || comparePrice <= price) return 0;
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export const FABRIC_OPTIONS = [
  'Silk',
  'Cotton',
  'Georgette',
  'Chiffon',
  'Crepe',
  'Organza',
  'Velvet',
  'Satin',
  'Linen',
  'Banarasi Silk',
  'Kanjivaram Silk',
  'Tussar Silk',
] as const;

export const SIZE_OPTIONS = [
  'XS',
  'S',
  'M',
  'L',
  'XL',
  'XXL',
  'XXXL',
  'Free Size',
] as const;

export const COLOR_OPTIONS = [
  { name: 'Red', value: '#DC2626' },
  { name: 'Maroon', value: '#7F1D1D' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Orange', value: '#F97316' },
  { name: 'Yellow', value: '#EAB308' },
  { name: 'Gold', value: '#D4AF37' },
  { name: 'Green', value: '#16A34A' },
  { name: 'Blue', value: '#2563EB' },
  { name: 'Navy', value: '#1E3A8A' },
  { name: 'Purple', value: '#9333EA' },
  { name: 'White', value: '#FFFFFF' },
  { name: 'Black', value: '#000000' },
  { name: 'Beige', value: '#D4B896' },
  { name: 'Brown', value: '#78350F' },
  { name: 'Grey', value: '#6B7280' },
  { name: 'Multi', value: 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff)' },
] as const;

export const OCCASION_OPTIONS = [
  'Wedding',
  'Party',
  'Festive',
  'Casual',
  'Office',
  'Bridal',
  'Ceremony',
  'Reception',
  'Sangeet',
  'Mehendi',
] as const;

export const CATEGORY_OPTIONS = [
  { id: 'women_sarees', name: 'Women Sarees', slug: 'women-sarees' },
  { id: 'women_dresses', name: 'Women Dresses', slug: 'women-dresses' },
  { id: 'men_wear', name: "Men's Ethnic", slug: 'men-wear' },
  { id: 'kids_wear', name: 'Kids Wear', slug: 'kids-wear' },
] as const;

export const SUB_CATEGORY_OPTIONS: Record<string, string[]> = {
  women_sarees: ['Kanjivaram', 'Banarasi', 'Chanderi', 'Patola', 'Bandhani', 'Paithani', 'Mysore Silk', 'Tussar'],
  women_dresses: ['Lehenga', 'Anarkali', 'Gown', 'Sharara', 'Gharara', 'Salwar Suit', 'Kurti'],
  men_wear: ['Kurta', 'Sherwani', 'Nehru Jacket', 'Dhoti', 'Indo-Western', 'Kurta Pajama'],
  kids_wear: ['Boys Kurta', 'Girls Lehenga', 'Girls Dress', 'Boys Sherwani', 'Kids Saree'],
};

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
] as const;
