import { Link } from '@inertiajs/react';
import { AppLayout } from '@/components/app-layout';
import { store, home } from '@/routes';

export default function CheckoutSuccess() {
    return (
        <AppLayout title="Order placed">
            <div className="mx-auto max-w-xl rounded-3xl border-2 bg-white p-10 text-center shadow-lg">
                <div className="text-6xl">🎉</div>
                <h1 className="mt-4 text-3xl font-black text-ink">
                    Order placed!
                </h1>
                <p className="mt-3">
                    Your checkout was simulated successfully. Thanks for
                    shopping at GameVault — no real payment was taken.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                        href={store.url()}
                        className="rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 font-bold text-white transition hover:opacity-90"
                    >
                        Keep shopping
                    </Link>
                    <Link
                        href={home.url()}
                        className="rounded-full border-2 px-6 py-3 font-bold text-ink transition hover:bg-cream"
                    >
                        Back home
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
