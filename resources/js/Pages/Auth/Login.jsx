import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="email" value="Alamat Email" className="text-lg font-bold text-[#005EAA]" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-6">
                    <InputLabel htmlFor="password" value="Kata Sandi" className="text-lg font-bold text-[#005EAA]" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-base font-semibold text-gray-700">
                            Ingat Saya
                        </span>
                    </label>
                </div>

                <div className="mt-8 flex flex-col items-center justify-center space-y-4">
                    <PrimaryButton className="w-full justify-center py-3 text-lg font-bold bg-[#005EAA] hover:bg-[#004A87]" disabled={processing}>
                        MASUK
                    </PrimaryButton>
                    
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="text-base text-blue-600 font-semibold underline hover:text-blue-800"
                        >
                            Lupa Kata Sandi?
                        </Link>
                    )}
                </div>
            </form>
        </GuestLayout>
    );
}
