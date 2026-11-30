import { cn } from '@/lib/utils';

/**
 * A colorful placeholder cover, since games in this catalog ship without
 * artwork. Colors are derived deterministically from the product id.
 */
const palettes = [
    'from-violet-300 to-violet-500',
    'from-violet-200 to-violet-400',
    'from-violet-400 to-violet-600',
    'from-violet-300 to-violet-600',
    'from-violet-200 to-violet-500',
    'from-violet-400 to-violet-500',
    'from-violet-300 to-violet-700',
    'from-violet-200 to-violet-600',
];

function initials(title: string): string {
    return title
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? '')
        .join('');
}

export function GameCover({
    id,
    title,
    className,
}: {
    id: number;
    title: string;
    className?: string;
}) {
    const palette = palettes[id % palettes.length];

    return (
        <div
            className={cn(
                'flex items-center justify-center bg-gradient-to-br font-black tracking-tight text-white',
                palette,
                className,
            )}
            aria-hidden="true"
        >
            {initials(title)}
        </div>
    );
}
