import { Head, Link, useForm } from '@inertiajs/react';
import { AppLayout } from '@/components/app-layout';
import { login, register } from '@/routes';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post(register.url());
    }

    return (
        <AppLayout title="Register">
            <Head title="Register" />
            <div className="mx-auto max-w-md rounded-3xl border-2 bg-white p-8 shadow-lg">
                <h1 className="text-2xl font-black text-ink">
                    Create your account ✨
                </h1>
                <p className="mt-1 text-sm">
                    Register with your email address and a password.
                </p>

                <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
                    <div>
                        <label className="mb-1 block text-sm font-bold text-ink">
                            Name
                        </label>
                        <input
                            type="text"
                            required
                            autoComplete="name"
                            value={data.name}
                            onChange={(event) =>
                                setData('name', event.target.value)
                            }
                            className="w-full rounded-lg border-2 px-3 py-2 outline-none focus:border-violet-400"
                        />
                        {errors.name && (
                            <p className="mt-1 text-sm font-semibold text-red-500">
                                {errors.name}
                            </p>
                        )}
                    </div>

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
                            autoComplete="new-password"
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

                    <div>
                        <label className="mb-1 block text-sm font-bold text-ink">
                            Confirm password
                        </label>
                        <input
                            type="password"
                            required
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(event) =>
                                setData(
                                    'password_confirmation',
                                    event.target.value,
                                )
                            }
                            className="w-full rounded-lg border-2 px-3 py-2 outline-none focus:border-violet-400"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 font-bold text-white shadow transition hover:opacity-90 disabled:opacity-50"
                    >
                        {processing ? 'Creating…' : 'Register'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm">
                    Already have an account?{' '}
                    <Link
                        href={login.url()}
                        className="font-bold text-violet-600 hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
