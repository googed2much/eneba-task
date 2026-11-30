import type { ReactNode } from 'react';
import { CartProvider } from '@/cart';

/**
 * Persistent root layout. Rendered inside Inertia's page context so it can
 * read shared props and provide app-wide state like the cart.
 */
export function RootLayout({ children }: { children: ReactNode }) {
    return <CartProvider>{children}</CartProvider>;
}
