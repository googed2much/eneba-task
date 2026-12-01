import { createInertiaApp } from '@inertiajs/react';
import { RootLayout } from './components/root-layout';

const appName = import.meta.env.VITE_APP_NAME || 'GameVault';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    progress: {
        // Keep the progress indicator inside the purple scheme; no overlay/backdrop.
        color: '#a78bfa',
        popover: false,
    },
    // Persistent root layout, rendered inside Inertia's page context.
    layout: () => RootLayout,
});
