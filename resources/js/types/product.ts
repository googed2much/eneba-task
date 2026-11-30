export type Seller = {
    id: number;
    name: string;
    website: string | null;
};

export type Offer = {
    id: number;
    product_id: number;
    seller_id: number;
    price_cents: number;
    stock: number;
    seller: Seller;
};

export type Product = {
    id: number;
    title: string;
    slug: string;
    description: string;
    genre: string;
    platform: string;
    release_date: string | null;
    units_sold: number;
    offers: Offer[];
    price_from_cents?: number | null;
    seller_count?: number;
};

export type StoreFilters = {
    search: string;
    genre: string;
    platform: string;
    seller: string;
    min_price: string;
    max_price: string;
    sort: string;
};

export type StoreOptions = {
    genres: string[];
    platforms: string[];
    sellers: { id: number; name: string }[];
    sorts: string[];
};
