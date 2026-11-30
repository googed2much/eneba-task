import { Link, router, usePage } from '@inertiajs/react';
import { AppLayout } from '@/components/app-layout';
import { GameCover } from '@/components/game-cover';
import { useCart } from '@/cart';
import { formatCents, formatDate } from '@/lib/format';
import { home, store, login } from '@/routes';
import type { Offer, Product } from '@/types';

export default function ProductShow({ product }: { product: Product }) {
    const { addItem } = useCart();
    const { auth } = usePage().props;
    const isGuest = (auth?.user ?? null) === null;

    async function addToCart(offer: Offer) {
        await addItem({
            offer_id: offer.id,
            quantity: 1,
            price_cents: offer.price_cents,
            stock: offer.stock,
            product: {
                id: product.id,
                title: product.title,
                slug: product.slug,
                platform: product.platform,
                genre: product.genre,
            },
            seller: offer.seller,
        });
    }

    return (
        <AppLayout title={product.title}>
            {/* Breadcrumb */}
            <nav className="mb-6 text-sm">
                <Link href={home.url()} className="hover:text-violet-600">
                    Home
                </Link>{' '}
                /{' '}
                <Link href={store.url()} className="hover:text-violet-600">
                    Store
                </Link>{' '}
                / <span className="text-ink">{product.title}</span>
            </nav>

            <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
                <GameCover
                    id={product.id}
                    title={product.title}
                    className="h-72 w-full rounded-3xl text-6xl shadow-lg lg:h-full"
                />

                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                            {product.genre}
                        </span>
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                            {product.platform}
                        </span>
                    </div>

                    <h1 className="mt-3 text-4xl font-black text-ink">
                        {product.title}
                    </h1>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm">
                        <span>
                            📅 Released {formatDate(product.release_date)}
                        </span>
                        <span>
                            🏆 {product.units_sold.toLocaleString()} units sold
                        </span>
                        <span>
                            🛒 {product.offers.length}{' '}
                            {product.offers.length === 1 ? 'seller' : 'sellers'}
                        </span>
                    </div>

                    <p className="mt-5">{product.description}</p>

                    {/* Sellers */}
                    <section className="mt-8">
                        <h2 className="mb-3 text-2xl font-black text-ink">
                            Available sellers
                        </h2>
                        <ul className="flex flex-col gap-3">
                            {product.offers.map((offer) => (
                                <li
                                    key={offer.id}
                                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 bg-white p-4"
                                >
                                    <div>
                                        <p className="font-bold text-ink">
                                            {offer.seller.name}
                                        </p>
                                        <p className="text-xs">
                                            {offer.stock} in stock
                                            {offer.seller.website && (
                                                <>
                                                    {' · '}
                                                    <a
                                                        href={
                                                            offer.seller.website
                                                        }
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-violet-600 hover:underline"
                                                    >
                                                        storefront
                                                    </a>
                                                </>
                                            )}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <p className="text-xl font-black text-violet-600">
                                            {formatCents(offer.price_cents)}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                void addToCart(offer)
                                            }
                                            className="hover: rounded-full bg-ink px-5 py-2 text-sm font-bold text-white transition"
                                        >
                                            Add to cart
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {isGuest && (
                        <p className="mt-4 text-sm">
                            Your cart is saved in this browser.{' '}
                            <button
                                type="button"
                                onClick={() => router.visit(login.url())}
                                className="font-bold text-violet-600 hover:underline"
                            >
                                Sign in
                            </button>{' '}
                            to checkout.
                        </p>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
