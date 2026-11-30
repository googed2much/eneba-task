import { Head, Link, usePage, router } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useCart } from '@/cart';
import { cn } from '@/lib/utils';
import { home, store, login, register, logout, checkout } from '@/routes';
import cartRoutes from '@/routes/cart';

function SearchBar({ className }: { className?: string }) {
    return (
        <form
            method="GET"
            action={store.url()}
            className={cn('flex items-center gap-2', className)}
            role="search"
        >
            <input
                type="search"
                name="search"
                placeholder="Search games…"
                className="placeholder: w-full rounded-full border-2 px-4 py-2 text-sm text-ink shadow-sm outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300"
            />
            <button
                type="submit"
                className="hover: rounded-full bg-ink px-4 py-2 text-sm font-bold text-white transition"
            >
                Search
            </button>
        </form>
    );
}

export function AppLayout({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    const { auth } = usePage().props;
    const user = auth?.user ?? null;
    const { totalQuantity } = useCart();

    return (
        <>
            <Head title={title} />
            <div className="min-h-screen bg-cream">
                <header className="bg-gradient-to-r from-violet-600 via-violet-500 to-violet-400 text-white">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3">
                        <Link
                            href={home.url()}
                            className="flex items-center gap-2 text-xl font-black tracking-tight"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-violet-600">
                                🎮
                            </span>
                            <span>
                                Game
                                <span className="text-violet-300">Vault</span>
                            </span>
                        </Link>

                        <nav className="flex items-center gap-1 text-sm font-semibold">
                            <Link
                                href={home.url()}
                                className="hover: rounded-full px-3 py-1.5 transition"
                            >
                                Home
                            </Link>
                            <Link
                                href={store.url()}
                                className="hover: rounded-full px-3 py-1.5 transition"
                            >
                                Store
                            </Link>
                        </nav>

                        <SearchBar className="order-last w-full sm:order-none sm:ml-auto sm:w-72" />

                        <div className="flex items-center gap-2">
                            <Link
                                href={cartRoutes.index.url()}
                                className="hover: relative rounded-full px-3 py-1.5 text-sm font-bold transition"
                            >
                                Cart
                                {totalQuantity > 0 && (
                                    <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-300 px-1 text-xs font-black text-ink">
                                        {totalQuantity}
                                    </span>
                                )}
                            </Link>

                            {user ? (
                                <>
                                    <Link
                                        href={checkout.url()}
                                        className="hover: hidden rounded-full bg-ink px-3 py-1.5 text-sm font-bold transition sm:inline-block"
                                    >
                                        Checkout
                                    </Link>
                                    <span className="hidden text-sm font-semibold sm:inline">
                                        Hi, {user.name}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            router.post(logout.url())
                                        }
                                        className="hover: rounded-full px-3 py-1.5 text-sm font-bold transition"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href={login.url()}
                                        className="hover: rounded-full px-3 py-1.5 text-sm font-bold transition"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href={register.url()}
                                        className="rounded-full bg-violet-300 px-3 py-1.5 text-sm font-bold text-ink transition hover:bg-violet-200"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>

                <footer className="mt-16 bg-ink py-8 text-center text-sm">
                    <p className="font-bold text-white">GameVault</p>
                    <p>Your colorful corner of the video game universe. 🕹️</p>
                </footer>
            </div>
        </>
    );
}
