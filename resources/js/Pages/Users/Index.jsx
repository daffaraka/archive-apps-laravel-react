import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Index({ users }) {
    const flash = usePage().props.flash || {};

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold leading-tight text-gray-800">
                    Manajemen Pengguna
                </h2>
            }
        >
            <Head title="Manajemen Pengguna" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    
                    {flash.success && (
                        <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg font-bold text-lg">
                            {flash.success}
                        </div>
                    )}
                    {flash.error && (
                        <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg font-bold text-lg">
                            {flash.error}
                        </div>
                    )}

                    <div className="mb-4 flex justify-end">
                        <Link 
                            href={route('users.create')} 
                            className="bg-green-600 hover:bg-green-800 text-white font-bold py-3 px-8 rounded-lg shadow-md border-b-4 border-green-900 active:border-b-0 active:mt-1 text-lg"
                        >
                            TAMBAH PENGGUNA
                        </Link>
                    </div>

                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg border-2 border-gray-300">
                        <div className="overflow-x-auto">
                            <table className="min-w-full border-collapse border border-gray-400">
                                <thead className="bg-[#005EAA]">
                                    <tr>
                                        <th className="px-6 py-5 text-left text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Nama</th>
                                        <th className="px-6 py-5 text-left text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Email</th>
                                        <th className="px-6 py-5 text-left text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Hak Akses / Jabatan</th>
                                        <th className="px-6 py-5 text-center text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.data.map((user, index) => (
                                        <tr key={user.id} className={index % 2 === 0 ? 'bg-white hover:bg-yellow-50' : 'bg-gray-100 hover:bg-yellow-50'}>
                                            <td className="px-6 py-5 whitespace-nowrap text-lg font-bold text-gray-900 border border-gray-300">{user.name}</td>
                                            <td className="px-6 py-5 text-lg font-semibold text-gray-800 border border-gray-300">{user.email}</td>
                                            <td className="px-6 py-5 whitespace-nowrap text-lg font-bold text-blue-800 border border-gray-300">
                                                {user.roles && user.roles.length > 0 ? user.roles[0].name.toUpperCase() : '-'}
                                            </td>
                                            <td className="px-6 py-5 whitespace-nowrap text-center border border-gray-300 space-x-2">
                                                <Link 
                                                    href={route('users.edit', user.id)} 
                                                    className="inline-block text-white bg-yellow-500 hover:bg-yellow-600 font-bold py-2 px-6 rounded-lg shadow-md border-b-4 border-yellow-700 active:border-b-0 active:mt-1"
                                                >
                                                    UBAH
                                                </Link>
                                                <Link 
                                                    href={route('users.destroy', user.id)} 
                                                    method="delete"
                                                    as="button"
                                                    className="inline-block text-white bg-red-600 hover:bg-red-800 font-bold py-2 px-6 rounded-lg shadow-md border-b-4 border-red-900 active:border-b-0 active:mt-1"
                                                >
                                                    HAPUS
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                    {users.data.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-10 text-center text-2xl text-gray-500 font-bold border border-gray-300 bg-gray-50">
                                                Tidak ada pengguna ditemukan.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {users.links && users.links.length > 3 && (
                            <div className="p-6 bg-white border-t border-gray-200 flex flex-wrap justify-center gap-2">
                                {users.links.map((link, index) => (
                                    link.url === null ? (
                                        <span key={index} className="px-4 py-2 border rounded text-gray-400 bg-gray-50 text-base font-bold" dangerouslySetInnerHTML={{ __html: link.label }} />
                                    ) : (
                                        <Link 
                                            key={index} 
                                            href={link.url}
                                            className={`px-4 py-2 border rounded font-bold text-base transition-colors ${link.active ? 'bg-[#005EAA] text-white border-[#005EAA]' : 'text-[#005EAA] hover:bg-yellow-50 hover:border-yellow-500'}`}
                                            dangerouslySetInnerHTML={{ __html: link.label }} 
                                        />
                                    )
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
