import { Link, router } from '@inertiajs/react';
import { AppLayout } from '@/components/app-layout';
import { useCart } from '@/cart';
import { formatCents } from '@/lib/format';
import { store, login, checkout } from '@/routes';
import productsRoutes from '@/routes/products';

export default function Cart() {
    const {
        items,
        totalQuantity,
        subtotalCents,
        isGuest,
        updateQuantity,
        removeItem,
        clear,
    } = useCart();

    function checkoutNow() {
        // Checkout is only available to registered users; guests go to login.
        if (isGuest) {
            router.visit(login.url());

            return;
        }

        router.visit(checkout.url());
    }

    return (
        <AppLayout title="Cart">
            <h1 className="text-3xl font-black text-ink">Your cart 🛒</h1>
            <p className="mt-1 text-sm">
                {isGuest
                    ? 'Saved in your browser while you shop.'
                    : 'Saved to your account.'}
            </p>

            {items.length === 0 ? (
                <div className="mt-8 rounded-2xl border-2 border-dashed bg-white p-10 text-center">
                    <p className="text-lg font-bold text-ink">
                        Your cart is empty 🎮
                    </p>
                    <p className="mt-1 text-sm">
                        Find something great in the store.
                    </p>
                    <Link
                        href={store.url()}
                        className="mt-4 inline-block rounded-full bg-violet-500 px-6 py-3 font-bold text-white transition hover:bg-violet-600"
                    >
                        Browse games
                    </Link>
                </div>
            ) : (
                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
                    <ul className="flex flex-col gap-3">
                        {items.map((item) => (
                            <li
                                key={item.id}
                                className="flex flex-wrap items-center gap-4 rounded-2xl border-2 bg-white p-4"
                            >
                                <Link
                                    href={productsRoutes.show.url(
                                        item.product.slug,
                                    )}
                                    className="font-bold text-ink hover:text-violet-600"
                                >
                                    {item.product.title}
                                </Link>
                                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">
                                    {item.product.platform}
                                </span>
                                <span className="text-xs">
                                    sold by {item.seller.name}
                                </span>

                                <div className="ml-auto flex items-center gap-3">
                                    <div className="flex items-center gap-1 rounded-full border-2 px-2 py-1">
                                        <button
                                            type="button"
                                            aria-label="Decrease quantity"
                                            onClick={() =>
                                                void updateQuantity(
                                                    item.id,
                                                    item.quantity - 1,
                                                )
                                            }
                                            className="h-6 w-6 rounded-full bg-cream font-bold hover:bg-ink hover:text-white"
                                        >
                                            −
                                        </button>
                                        <span className="w-6 text-center text-sm font-bold">
                                            {item.quantity}
                                        </span>
                                        <button
                                            type="button"
                                            aria-label="Increase quantity"
                                            onClick={() =>
                                                void updateQuantity(
                                                    item.id,
                                                    item.quantity + 1,
                                                )
                                            }
                                            className="h-6 w-6 rounded-full bg-cream font-bold hover:bg-ink hover:text-white"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span className="w-20 text-right font-black text-violet-600">
                                        {formatCents(
                                            item.price_cents * item.quantity,
                                        )}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => void removeItem(item.id)}
                                        className="rounded-full px-2 py-1 text-xs font-bold text-red-500 hover:bg-red-50"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <aside className="h-fit rounded-2xl border-2 bg-white p-5">
                        <h2 className="text-lg font-black text-ink">Summary</h2>
                        <div className="mt-3 flex justify-between text-sm">
                            <span>{totalQuantity} items</span>
                            <span>{formatCents(subtotalCents)}</span>
                        </div>
                        <div className="mt-1 flex justify-between text-sm">
                            <span>Shipping</span>
                            <span className="font-bold text-violet-600">
                                Free
                            </span>
                        </div>
                        <div className="mt-3 flex justify-between border-t-2 pt-3 text-lg font-black text-ink">
                            <span>Total</span>
                            <span className="text-violet-600">
                                {formatCents(subtotalCents)}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={checkoutNow}
                            className="mt-5 w-full rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 font-bold text-white shadow transition hover:opacity-90"
                        >
                            Checkout
                        </button>

                        {isGuest && (
                            <p className="mt-2 text-center text-xs">
                                You'll need to{' '}
                                <button
                                    type="button"
                                    onClick={() => router.visit(login.url())}
                                    className="font-bold text-violet-600 hover:underline"
                                >
                                    log in
                                </button>{' '}
                                to checkout.
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={() => void clear()}
                            className="mt-3 w-full rounded-full px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50"
                        >
                            Clear cart
                        </button>
                    </aside>
                </div>
            )}
        </AppLayout>
    );
}
