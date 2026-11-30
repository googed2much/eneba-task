import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import type { ReactNode } from 'react';
import { usePage } from '@inertiajs/react';
import { apiFetch } from '@/lib/api';
import cartRoutes from '@/routes/cart';
import type { CartItem, CartState, NewCartItem } from '@/types';

const STORAGE_KEY = 'guest_cart';

function computeTotals(items: CartItem[]): {
    totalQuantity: number;
    subtotalCents: number;
} {
    return {
        totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
        subtotalCents: items.reduce(
            (sum, item) => sum + item.quantity * item.price_cents,
            0,
        ),
    };
}

function readGuestCart(): CartItem[] {
    try {
        // Prefer the local session, falling back to persistent local storage.
        const raw =
            window.sessionStorage.getItem(STORAGE_KEY) ??
            window.localStorage.getItem(STORAGE_KEY);
        const parsed: unknown = raw ? JSON.parse(raw) : [];

        return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
    } catch {
        return [];
    }
}

function writeGuestCart(items: CartItem[]): void {
    const serialized = JSON.stringify(items);

    // Guests keep their cart in a local session (and persistent local
    // storage), never in the server-side database.
    window.sessionStorage.setItem(STORAGE_KEY, serialized);
    window.localStorage.setItem(STORAGE_KEY, serialized);
}

function clearGuestCart(): void {
    window.sessionStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(STORAGE_KEY);
}

export type CartContextValue = {
    items: CartItem[];
    totalQuantity: number;
    subtotalCents: number;
    isGuest: boolean;
    addItem: (item: NewCartItem) => Promise<void>;
    updateQuantity: (id: number | string, quantity: number) => Promise<void>;
    removeItem: (id: number | string) => Promise<void>;
    clear: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
    const page = usePage();
    const auth = page.props.auth;
    const url = page.url;
    const user = auth?.user ?? null;
    const isGuest = user === null;

    const [items, setItems] = useState<CartItem[]>([]);
    const wasGuest = useRef<boolean | null>(null);

    const applyCart = useCallback((cart: CartState) => {
        setItems(cart.items);
    }, []);

    const refreshFromServer = useCallback(async () => {
        const cart = await apiFetch<CartState>(cartRoutes.show.url());
        applyCart(cart);
    }, [applyCart]);

    // Initialize + react to authentication changes.
    useEffect(() => {
        if (isGuest) {
            setItems(readGuestCart());
        } else {
            void (async () => {
                const guestItems = readGuestCart();

                // Migrate a guest cart into the database on sign-in.
                if (wasGuest.current === true && guestItems.length > 0) {
                    try {
                        const merged = await apiFetch<CartState>(
                            cartRoutes.sync.url(),
                            {
                                method: 'POST',
                                body: JSON.stringify({
                                    items: guestItems.map((item) => ({
                                        offer_id: item.offer_id,
                                        quantity: item.quantity,
                                    })),
                                }),
                            },
                        );
                        clearGuestCart();
                        applyCart(merged);

                        return;
                    } catch {
                        // Fall back to plain refresh below.
                    }
                }

                try {
                    await refreshFromServer();
                } catch {
                    setItems([]);
                }
            })();
        }

        wasGuest.current = isGuest;
    }, [isGuest, url, applyCart, refreshFromServer]);

    const addItem = useCallback(
        async (item: NewCartItem) => {
            const quantity = Math.max(1, item.quantity ?? 1);

            if (isGuest) {
                setItems((current) => {
                    const next = [...current];
                    const existing = next.find(
                        (candidate) => candidate.offer_id === item.offer_id,
                    );

                    if (existing) {
                        existing.quantity = Math.min(
                            99,
                            existing.quantity + quantity,
                        );
                    } else {
                        next.push({
                            ...item,
                            id: `guest-${item.offer_id}`,
                            quantity,
                        });
                    }

                    writeGuestCart(next);

                    return next;
                });

                return;
            }

            const cart = await apiFetch<CartState>(
                cartRoutes.items.store.url(),
                {
                    method: 'POST',
                    body: JSON.stringify({
                        offer_id: item.offer_id,
                        quantity,
                    }),
                },
            );
            applyCart(cart);
        },
        [isGuest, applyCart],
    );

    const updateQuantity = useCallback(
        async (id: number | string, quantity: number) => {
            const nextQuantity = Math.max(0, quantity);

            if (isGuest) {
                setItems((current) => {
                    const next = current
                        .map((item) =>
                            item.id === id
                                ? { ...item, quantity: nextQuantity }
                                : item,
                        )
                        .filter((item) => item.quantity > 0);

                    writeGuestCart(next);

                    return next;
                });

                return;
            }

            const cart = await apiFetch<CartState>(
                cartRoutes.items.update.url({ cartItem: id as number }),
                {
                    method: 'PATCH',
                    body: JSON.stringify({ quantity: nextQuantity }),
                },
            );
            applyCart(cart);
        },
        [isGuest, applyCart],
    );

    const removeItem = useCallback(
        async (id: number | string) => {
            if (isGuest) {
                setItems((current) => {
                    const next = current.filter((item) => item.id !== id);
                    writeGuestCart(next);

                    return next;
                });

                return;
            }

            const cart = await apiFetch<CartState>(
                cartRoutes.items.destroy.url({ cartItem: id as number }),
                { method: 'DELETE' },
            );
            applyCart(cart);
        },
        [isGuest, applyCart],
    );

    const clear = useCallback(async () => {
        if (isGuest) {
            clearGuestCart();
            setItems([]);

            return;
        }

        const cart = await apiFetch<CartState>(cartRoutes.clear.url(), {
            method: 'DELETE',
        });
        applyCart(cart);
    }, [isGuest, applyCart]);

    const value = useMemo<CartContextValue>(() => {
        const totals = computeTotals(items);

        return {
            items,
            ...totals,
            isGuest,
            addItem,
            updateQuantity,
            removeItem,
            clear,
        };
    }, [items, isGuest, addItem, updateQuantity, removeItem, clear]);

    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    );
}

export function useCart(): CartContextValue {
    const context = useContext(CartContext);

    if (context === null) {
        throw new Error('useCart must be used within a CartProvider');
    }

    return context;
}
