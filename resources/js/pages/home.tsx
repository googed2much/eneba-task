import { Link } from '@inertiajs/react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { AppLayout } from '@/components/app-layout';
import { ProductCard } from '@/components/product-card';
import { store } from '@/routes';
import type { Product } from '@/types';

/** Randomly pick `count` items without mutating the source. */
function pickRandom<T>(items: T[], count: number): T[] {
    return [...items].sort(() => Math.random() - 0.5).slice(0, count);
}

export default function Home({ bestSellers }: { bestSellers: Product[] }) {
    // Three randomly selected best-sellers, chosen once per page load.
    const bannerPicks = useMemo(
        () => pickRandom(bestSellers, 3),
        [bestSellers],
    );

    const trackRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const count = bannerPicks.length;

    // Scroll to a slide, wrapping around past the ends.
    const goToSlide = useCallback(
        (index: number) => {
            const track = trackRef.current;

            if (track === null || count === 0) {
                return;
            }

            const wrapped = ((index % count) + count) % count;

            track.scrollTo({
                left: wrapped * track.clientWidth,
                behavior: 'smooth',
            });
            setActive(wrapped);
        },
        [count],
    );

    const handleScroll = useCallback(() => {
        const track = trackRef.current;

        if (track === null || track.clientWidth === 0) {
            return;
        }

        setActive(Math.round(track.scrollLeft / track.clientWidth));
    }, []);

    return (
        <AppLayout title="Home">
            {/* Simple, full-width, scrollable banner of three random best-sellers. */}
            <section className="relative right-1/2 left-1/2 -mx-[50vw] mb-12 w-screen overflow-hidden bg-gradient-to-br from-violet-100 via-violet-200 to-violet-100 py-12">
                {/* Scrollable track: one best-seller fills the whole banner. */}
                <div
                    ref={trackRef}
                    onScroll={handleScroll}
                    className="flex w-full snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden"
                >
                    {bannerPicks.map((product) => (
                        <div
                            key={product.id}
                            className="w-full shrink-0 snap-start px-4"
                        >
                            <div className="mx-auto max-w-7xl">
                                <h1 className="mb-6 text-3xl font-black text-ink sm:text-4xl">
                                    Featured best seller 🎮
                                </h1>
                                <ProductCard product={product} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Wrap-around arrows. */}
                {count > 1 && (
                    <>
                        <button
                            type="button"
                            aria-label="Previous best seller"
                            onClick={() => goToSlide(active - 1)}
                            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-violet-50 p-3 text-xl font-black text-violet-900 shadow transition hover:bg-violet-100"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            aria-label="Next best seller"
                            onClick={() => goToSlide(active + 1)}
                            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-violet-50 p-3 text-xl font-black text-violet-900 shadow transition hover:bg-violet-100"
                        >
                            ›
                        </button>
                    </>
                )}

                {/* Slide indicator. */}
                {count > 1 && (
                    <div className="mt-6 flex justify-center gap-2">
                        {bannerPicks.map((product, index) => (
                            <button
                                key={product.id}
                                type="button"
                                aria-label={`Go to best seller ${index + 1}`}
                                onClick={() => goToSlide(index)}
                                className={
                                    'h-2.5 rounded-full transition-all ' +
                                    (index === active
                                        ? 'w-6 bg-violet-700'
                                        : 'w-2.5 bg-violet-300')
                                }
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Best sellers */}
            <section>
                <div className="mb-6 flex items-end justify-between">
                    <div>
                        <h2 className="text-3xl font-black text-ink">
                            Best sellers
                        </h2>
                        <p className="text-sm">
                            The products that sold the most units.
                        </p>
                    </div>
                    <Link
                        href={store.url({ query: { sort: 'best_selling' } })}
                        className="rounded-full bg-violet-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-violet-700"
                    >
                        See all
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {bestSellers.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </AppLayout>
    );
}
