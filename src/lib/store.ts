import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types/database';

export interface CartItemState {
    product: Product;
    quantity: number;
    size: string;
    color: string;
}

interface CartStore {
    items: CartItemState[];
    isOpen: boolean;

    // Actions
    addItem: (product: Product, quantity: number, size: string, color: string) => void;
    removeItem: (productId: string, size: string, color: string) => void;
    updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;

    // Computed
    getItemCount: () => number;
    getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            addItem: (product, quantity, size, color) => {
                set((state) => {
                    const existingIndex = state.items.findIndex(
                        (item) =>
                            item.product.id === product.id &&
                            item.size === size &&
                            item.color === color
                    );

                    if (existingIndex > -1) {
                        const newItems = [...state.items];
                        newItems[existingIndex].quantity += quantity;
                        return { items: newItems, isOpen: true };
                    }

                    return {
                        items: [...state.items, { product, quantity, size, color }],
                        isOpen: true,
                    };
                });
            },

            removeItem: (productId, size, color) => {
                set((state) => ({
                    items: state.items.filter(
                        (item) =>
                            !(
                                item.product.id === productId &&
                                item.size === size &&
                                item.color === color
                            )
                    ),
                }));
            },

            updateQuantity: (productId, size, color, quantity) => {
                set((state) => {
                    if (quantity <= 0) {
                        return {
                            items: state.items.filter(
                                (item) =>
                                    !(
                                        item.product.id === productId &&
                                        item.size === size &&
                                        item.color === color
                                    )
                            ),
                        };
                    }

                    return {
                        items: state.items.map((item) =>
                            item.product.id === productId &&
                                item.size === size &&
                                item.color === color
                                ? { ...item, quantity }
                                : item
                        ),
                    };
                });
            },

            clearCart: () => set({ items: [] }),
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            getItemCount: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getSubtotal: () => {
                return get().items.reduce(
                    (total, item) => total + item.product.price * item.quantity,
                    0
                );
            },
        }),
        {
            name: 'ethnic-cart-storage',
        }
    )
);

// Wishlist Store
interface WishlistStore {
    items: Product[];
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
    clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product) => {
                set((state) => {
                    if (state.items.find((item) => item.id === product.id)) {
                        return state;
                    }
                    return { items: [...state.items, product] };
                });
            },

            removeItem: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== productId),
                }));
            },

            isInWishlist: (productId) => {
                return get().items.some((item) => item.id === productId);
            },

            clearWishlist: () => set({ items: [] }),
        }),
        {
            name: 'ethnic-wishlist-storage',
        }
    )
);
