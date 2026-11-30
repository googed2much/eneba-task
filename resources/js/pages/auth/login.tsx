import { Head, Link, useForm } from '@inertiajs/react';
import { AppLayout } from '@/components/app-layout';
import { home, login, register } from '@/routes';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post(login.url());
    }

    return (
        <AppLayout title="Login">
            <Head title="Login" />
            <div className="mx-auto max-w-md rounded-3xl border-2 bg-white p-8 shadow-lg">
                <h1 className="text-2xl font-black text-ink">
                    Welcome back 🎮
                </h1>
                <p className="mt-1 text-sm">
                    Log in with your email and password.
                </p>

                <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
                    <div>
                        <label className="mb-1 block text-sm font-bold text-ink">
                            Email
                        </label>
                        <input
                            type="email"
                            required
                            autoComplete="email"
                            value={data.email}
                            onChange={(event) =>
                                setData('email', event.target.value)
                            }
                            className="w-full rounded-lg border-2 px-3 py-2 outline-none focus:border-violet-400"
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm font-semibold text-red-500">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-bold text-ink">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(event) =>
                                setData('password', event.target.value)
                            }
                            className="w-full rounded-lg border-2 px-3 py-2 outline-none focus:border-violet-400"
                        />
                        {errors.password && (
                            <p className="mt-1 text-sm font-semibold text-red-500">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(event) =>
                                setData('remember', event.target.checked)
                            }
                            className="h-4 w-4 rounded"
                        />
                        Remember me
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 font-bold text-white shadow transition hover:opacity-90 disabled:opacity-50"
                    >
                        {processing ? 'Logging in…' : 'Login'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm">
                    No account yet?{' '}
                    <Link
                        href={register.url()}
                        className="font-bold text-violet-600 hover:underline"
                    >
                        Register
                    </Link>{' '}
                    ·{' '}
                    <Link
                        href={home.url()}
                        className="font-bold text-violet-600 hover:underline"
                    >
                        Back home
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
