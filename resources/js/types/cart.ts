export type CartProductSummary = {
    id: number;
    title: string;
    slug: string;
    platform: string;
    genre: string;
};

export type CartItem = {
    id: number | string;
    offer_id: number;
    quantity: number;
    price_cents: number;
    stock: number;
    product: CartProductSummary;
    seller: { id: number; name: string; website: string | null };
};

export type CartState = {
    items: CartItem[];
    total_quantity: number;
    subtotal_cents: number;
};

/** A cart item before it has been assigned an id / added to a cart. */
export type NewCartItem = Omit<CartItem, 'id' | 'quantity'> & {
    quantity?: number;
};
