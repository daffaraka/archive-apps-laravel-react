import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create({ roles }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('users.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold leading-tight text-gray-800">
                    Tambah Pengguna Baru
                </h2>
            }
        >
            <Head title="Tambah Pengguna" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg border-t-8 border-[#005EAA]">
                        <div className="p-8 bg-white border-b border-gray-200">
                            
                            <form onSubmit={submit} className="space-y-6">
                                <div>
                                    <label className="block text-xl font-bold text-gray-700 mb-2">Nama Lengkap</label>
                                    <input 
                                        type="text" 
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        className="w-full border-gray-300 focus:border-[#005EAA] focus:ring-[#005EAA] rounded-md shadow-sm p-4 text-lg" 
                                        required
                                    />
                                    {errors.name && <p className="text-red-500 font-bold mt-2">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-xl font-bold text-gray-700 mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className="w-full border-gray-300 focus:border-[#005EAA] focus:ring-[#005EAA] rounded-md shadow-sm p-4 text-lg" 
                                        required
                                    />
                                    {errors.email && <p className="text-red-500 font-bold mt-2">{errors.email}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xl font-bold text-gray-700 mb-2">Kata Sandi</label>
                                        <input 
                                            type="password" 
                                            value={data.password}
                                            onChange={e => setData('password', e.target.value)}
                                            className="w-full border-gray-300 focus:border-[#005EAA] focus:ring-[#005EAA] rounded-md shadow-sm p-4 text-lg" 
                                            required
                                        />
                                        {errors.password && <p className="text-red-500 font-bold mt-2">{errors.password}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xl font-bold text-gray-700 mb-2">Konfirmasi Kata Sandi</label>
                                        <input 
                                            type="password" 
                                            value={data.password_confirmation}
                                            onChange={e => setData('password_confirmation', e.target.value)}
                                            className="w-full border-gray-300 focus:border-[#005EAA] focus:ring-[#005EAA] rounded-md shadow-sm p-4 text-lg" 
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xl font-bold text-gray-700 mb-2">Hak Akses / Jabatan (Role)</label>
                                    <select 
                                        value={data.role}
                                        onChange={e => setData('role', e.target.value)}
                                        className="w-full border-gray-300 focus:border-[#005EAA] focus:ring-[#005EAA] rounded-md shadow-sm p-4 text-lg font-bold"
                                        required
                                    >
                                        <option value="" disabled>Pilih Hak Akses...</option>
                                        {roles.map(role => (
                                            <option key={role.id} value={role.name}>{role.name.toUpperCase()}</option>
                                        ))}
                                    </select>
                                    {errors.role && <p className="text-red-500 font-bold mt-2">{errors.role}</p>}
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-gray-200 mt-8">
                                    <Link 
                                        href={route('users.index')} 
                                        className="text-gray-600 hover:text-gray-900 font-bold text-lg"
                                    >
                                        Batal
                                    </Link>
                                    <button 
                                        type="submit" 
                                        disabled={processing}
                                        className="bg-[#005EAA] hover:bg-[#004A87] text-white font-bold py-4 px-10 rounded-lg shadow-md border-b-4 border-blue-900 active:border-b-0 active:mt-1 text-xl disabled:opacity-50"
                                    >
                                        {processing ? 'Menyimpan...' : 'SIMPAN PENGGUNA'}
                                    </button>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
