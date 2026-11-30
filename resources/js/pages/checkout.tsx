import { Link, router } from '@inertiajs/react';
import { AppLayout } from '@/components/app-layout';
import { useCart } from '@/cart';
import { formatCents } from '@/lib/format';
import cartRoutes from '@/routes/cart';
import checkoutRoutes from '@/routes/checkout';
import productsRoutes from '@/routes/products';
import { usePage } from '@inertiajs/react';

export default function Checkout() {
    const { items, totalQuantity, subtotalCents } = useCart();
    const { auth } = usePage().props;
    const user = auth?.user ?? null;

    function placeOrder() {
        router.post(checkoutRoutes.store.url());
    }

    return (
        <AppLayout title="Checkout">
            <h1 className="text-3xl font-black text-ink">Checkout ✨</h1>
            <p className="mt-1 text-sm">
                This checkout is simulated — no payment details are required.
            </p>

            {user && (
                <p className="mt-3 rounded-xl px-4 py-2 text-sm font-semibold text-violet-800">
                    Checking out as {user.name} ({user.email})
                </p>
            )}

            {items.length === 0 ? (
                <div className="mt-8 rounded-2xl border-2 border-dashed bg-white p-10 text-center">
                    <p className="text-lg font-bold text-ink">
                        Nothing to checkout 🎮
                    </p>
                    <Link
                        href={cartRoutes.index.url()}
                        className="mt-4 inline-block rounded-full bg-violet-500 px-6 py-3 font-bold text-white transition hover:bg-violet-600"
                    >
                        Back to cart
                    </Link>
                </div>
            ) : (
                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
                    <ul className="flex flex-col gap-3">
                        {items.map((item) => (
                            <li
                                key={item.id}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 bg-white p-4"
                            >
                                <div>
                                    <Link
                                        href={productsRoutes.show.url(
                                            item.product.slug,
                                        )}
                                        className="font-bold text-ink hover:text-violet-600"
                                    >
                                        {item.product.title}
                                    </Link>
                                    <p className="text-xs">
                                        {item.product.platform} · sold by{' '}
                                        {item.seller.name} · qty {item.quantity}
                                    </p>
                                </div>
                                <p className="font-black text-violet-600">
                                    {formatCents(
                                        item.price_cents * item.quantity,
                                    )}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <aside className="h-fit rounded-2xl border-2 bg-white p-5">
                        <div className="flex justify-between text-sm">
                            <span>{totalQuantity} items</span>
                            <span>{formatCents(subtotalCents)}</span>
                        </div>
                        <div className="mt-3 flex justify-between border-t-2 pt-3 text-lg font-black text-ink">
                            <span>Total</span>
                            <span className="text-violet-600">
                                {formatCents(subtotalCents)}
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={placeOrder}
                            className="mt-5 w-full rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 font-bold text-white shadow transition hover:opacity-90"
                        >
                            Place order
                        </button>
                        <Link
                            href={cartRoutes.index.url()}
                            className="mt-3 block text-center text-xs font-bold hover:text-violet-600"
                        >
                            ← Back to cart
                        </Link>
                    </aside>
                </div>
            )}
        </AppLayout>
    );
}
