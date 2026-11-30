import { Link } from '@inertiajs/react';
import { formatCents } from '@/lib/format';
import productsRoutes from '@/routes/products';
import type { Product } from '@/types';
import { GameCover } from './game-cover';

export function ProductCard({ product }: { product: Product }) {
    return (
        <Link
            href={productsRoutes.show.url(product.slug)}
            className="group flex flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-sm transition hover:-translate-y-1 hover:border-violet-400 hover:shadow-lg"
        >
            <GameCover
                id={product.id}
                title={product.title}
                className="h-36 w-full text-3xl"
            />
            <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center gap-2">
                    <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">
                        {product.genre}
                    </span>
                    <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">
                        {product.platform}
                    </span>
                </div>
                <h3 className="text-lg font-bold text-ink group-hover:text-violet-600">
                    {product.title}
                </h3>
                <p className="line-clamp-2 text-sm">{product.description}</p>
                <div className="mt-auto flex items-end justify-between pt-2">
                    <div>
                        {product.price_from_cents != null && (
                            <p className="text-lg font-black text-violet-600">
                                from {formatCents(product.price_from_cents)}
                            </p>
                        )}
                        {product.seller_count != null && (
                            <p className="text-xs">
                                {product.seller_count}{' '}
                                {product.seller_count === 1
                                    ? 'seller'
                                    : 'sellers'}
                            </p>
                        )}
                    </div>
                    <p className="text-xs font-semibold text-violet-600">
                        {product.units_sold.toLocaleString()} sold
                    </p>
                </div>
            </div>
        </Link>
    );
}
