import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-[#005EAA] pt-12 sm:justify-center sm:pt-0">
            <div className="text-center mb-6">
                <Link href="/">
                    <h1 className="text-4xl font-bold text-white tracking-wider">ARSIP DINAS</h1>
                    <p className="text-blue-200 mt-2 text-lg">Pemerintah Provinsi DKI Jakarta</p>
                </Link>
            </div>

            <div className="w-full bg-white px-8 py-10 shadow-none sm:max-w-md sm:rounded-none border-t-8 border-yellow-400">
                {children}
            </div>
        </div>
    );
}
