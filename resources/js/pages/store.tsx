import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { AppLayout } from '@/components/app-layout';
import { ProductCard } from '@/components/product-card';
import { store } from '@/routes';
import type { Product, StoreFilters, StoreOptions } from '@/types';

const sortLabels: Record<string, string> = {
    title_asc: 'Title (A–Z)',
    title_desc: 'Title (Z–A)',
    newest: 'Newest releases',
    oldest: 'Oldest releases',
    price_asc: 'Price: low to high',
    price_desc: 'Price: high to low',
    best_selling: 'Best selling',
};

export default function Store({
    products,
    filters,
    options,
}: {
    products: Product[];
    filters: StoreFilters;
    options: StoreOptions;
}) {
    const [form, setForm] = useState<StoreFilters>(filters);

    function applyFilters(next: StoreFilters) {
        router.get(store.url(), cleanParams(next), {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }

    function update<K extends keyof StoreFilters>(
        key: K,
        value: StoreFilters[K],
    ) {
        const next = { ...form, [key]: value };
        setForm(next);
        applyFilters(next);
    }

    function submitSearch(event: React.FormEvent) {
        event.preventDefault();
        applyFilters(form);
    }

    return (
        <AppLayout title="Store">
            <div className="mb-6">
                <h1 className="text-3xl font-black text-ink">Store</h1>
                <p className="text-sm">
                    Every game available, {products.length}{' '}
                    {products.length === 1 ? 'result' : 'results'}.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
                {/* Filters */}
                <aside className="rounded-2xl border-2 bg-white p-5">
                    <h2 className="mb-4 text-lg font-black text-ink">
                        Filters
                    </h2>

                    <form
                        onSubmit={submitSearch}
                        className="flex flex-col gap-4"
                    >
                        <div>
                            <label className="mb-1 block text-xs font-bold">
                                Search
                            </label>
                            <input
                                type="search"
                                value={form.search}
                                onChange={(event) =>
                                    setForm((current) => ({
                                        ...current,
                                        search: event.target.value,
                                    }))
                                }
                                placeholder="Search games…"
                                className="w-full rounded-lg border-2 px-3 py-2 text-sm outline-none focus:border-violet-400"
                            />
                        </div>

                        <FilterSelect
                            label="Genre"
                            value={form.genre}
                            options={options.genres}
                            onChange={(value) => update('genre', value)}
                        />

                        <FilterSelect
                            label="Platform"
                            value={form.platform}
                            options={options.platforms}
                            onChange={(value) => update('platform', value)}
                        />

                        <FilterSelect
                            label="Seller"
                            value={form.seller}
                            options={options.sellers.map((seller) => ({
                                value: String(seller.id),
                                label: seller.name,
                            }))}
                            onChange={(value) => update('seller', value)}
                        />

                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="mb-1 block text-xs font-bold">
                                    Min price
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    step="0.01"
                                    value={form.min_price}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            min_price: event.target.value,
                                        }))
                                    }
                                    className="w-full rounded-lg border-2 px-3 py-2 text-sm outline-none focus:border-violet-400"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-bold">
                                    Max price
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    step="0.01"
                                    value={form.max_price}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            max_price: event.target.value,
                                        }))
                                    }
                                    className="w-full rounded-lg border-2 px-3 py-2 text-sm outline-none focus:border-violet-400"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="rounded-full bg-violet-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-violet-600"
                        >
                            Apply filters
                        </button>

                        <Link
                            href={store.url()}
                            className="rounded-full border-2 px-4 py-2 text-center text-sm font-bold text-ink transition hover:bg-cream"
                        >
                            Clear filters
                        </Link>
                    </form>
                </aside>

                {/* Results */}
                <div>
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <label className="text-sm font-bold">Sort by</label>
                        <select
                            value={form.sort}
                            onChange={(event) =>
                                update('sort', event.target.value)
                            }
                            className="rounded-lg border-2 px-3 py-2 text-sm font-semibold outline-none focus:border-violet-400"
                        >
                            {options.sorts.map((sort) => (
                                <option key={sort} value={sort}>
                                    {sortLabels[sort] ?? sort}
                                </option>
                            ))}
                        </select>
                    </div>

                    {products.length === 0 ? (
                        <div className="rounded-2xl border-2 border-dashed bg-white p-10 text-center">
                            <p className="text-lg font-bold text-ink">
                                No games match your filters 🎮
                            </p>
                            <p className="mt-1 text-sm">
                                Try clearing some filters or searching for
                                something else.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

function FilterSelect({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: string;
    options: (string | { value: string; label: string })[];
    onChange: (value: string) => void;
}) {
    return (
        <div>
            <label className="mb-1 block text-xs font-bold">{label}</label>
            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="w-full rounded-lg border-2 px-3 py-2 text-sm font-semibold outline-none focus:border-violet-400"
            >
                <option value="">All {label.toLowerCase()}s</option>
                {options.map((option) => {
                    const opt =
                        typeof option === 'string'
                            ? { value: option, label: option }
                            : option;

                    return (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    );
                })}
            </select>
        </div>
    );
}

function cleanParams(filters: StoreFilters): Record<string, string> {
    return Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value !== ''),
    );
}
