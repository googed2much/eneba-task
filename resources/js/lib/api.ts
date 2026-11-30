/** Read the Laravel XSRF-TOKEN cookie. */
function getXsrfToken(): string | null {
    const match = document.cookie
        .split('; ')
        .find((row) => row.startsWith('XSRF-TOKEN='));

    return match ? match.slice('XSRF-TOKEN='.length) : null;
}

/** Perform a same-origin JSON request against Laravel with CSRF handling. */
export async function apiFetch<T = unknown>(
    url: string,
    options: RequestInit = {},
): Promise<T> {
    const token = getXsrfToken();

    const extraHeaders: Record<string, string> = {};
    new Headers(options.headers ?? {}).forEach((value, key) => {
        extraHeaders[key] = value;
    });

    const response = await fetch(url, {
        credentials: 'same-origin',
        ...options,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            ...(token ? { 'X-XSRF-TOKEN': decodeURIComponent(token) } : {}),
            ...extraHeaders,
        },
    });

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return (await response.json()) as T;
}
