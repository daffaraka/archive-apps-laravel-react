import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect, useCallback } from 'react';
import debounce from 'lodash.debounce';

export default function Index({ documents, types, departments, filters }) {
    const user = usePage().props.auth.user;
    
    const [search, setSearch] = useState(filters.search || '');
    const [type, setType] = useState(filters.type || '');
    const [isLoading, setIsLoading] = useState(false);

    // Debounce function untuk mencegah request berturut-turut
    const debouncedSearch = useCallback(
        debounce((query, typeFilter) => {
            router.get(
                route('documents.index'),
                { search: query, type: typeFilter },
                { 
                    preserveState: true, 
                    preserveScroll: true, 
                    replace: true,
                    onStart: () => setIsLoading(true),
                    onFinish: () => setIsLoading(false),
                }
            );
        }, 500),
        []
    );

    useEffect(() => {
        // Jika baru load dan state sama dengan URL, jangan fetch ulang
        if (search !== (filters.search || '') || type !== (filters.type || '')) {
            debouncedSearch(search, type);
        }
    }, [search, type, debouncedSearch]);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold leading-tight text-gray-800">
                    Manajemen Arsip Naskah Dinas
                </h2>
            }
        >
            <Head title="Manajemen Arsip" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    
                    <div className="mb-6 bg-white p-6 shadow-sm sm:rounded-lg border-t-8 border-[#005EAA]">
                        <h3 className="text-xl font-bold text-[#005EAA] mb-4">Pencarian Cepat (Live Search)</h3>
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <label className="block text-lg font-bold text-gray-700 mb-2">Kata Kunci (Judul / No. Naskah)</label>
                                <input 
                                    type="text" 
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full border-gray-300 focus:border-[#005EAA] focus:ring-[#005EAA] rounded-md shadow-sm p-3 text-lg" 
                                    placeholder="Ketik untuk mencari otomatis..."
                                />
                            </div>
                            <div className="flex-1">
                                <label className="block text-lg font-bold text-gray-700 mb-2">Filter Jenis Naskah</label>
                                <select 
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                    className="w-full border-gray-300 focus:border-[#005EAA] focus:ring-[#005EAA] rounded-md shadow-sm p-3 text-lg"
                                >
                                    <option value="">Semua Jenis</option>
                                    {types.map(t => (
                                        <option key={t.id} value={t.id}>{t.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mb-4 flex justify-end">
                        <Link href={route('documents.create')} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-md text-lg">
                            + TAMBAH ARSIP BARU
                        </Link>
                    </div>

                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg border-2 border-gray-300 relative">
                        {/* Overlay Loading Khusus Tabel */}
                        {isLoading && (
                            <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center backdrop-blur-sm">
                                <div className="text-[#005EAA] font-bold text-xl flex items-center gap-2">
                                    <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Memuat Data...
                                </div>
                            </div>
                        )}

                        <div className={`overflow-x-auto transition-opacity duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
                            <table className="min-w-full border-collapse border border-gray-400">
                                <thead className="bg-[#005EAA]">
                                    <tr>
                                        <th className="px-6 py-5 text-center text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400 w-16">No</th>
                                        <th className="px-6 py-5 text-left text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">No. Naskah</th>
                                        <th className="px-6 py-5 text-left text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Judul Naskah</th>
                                        <th className="px-6 py-5 text-left text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Jenis & Bidang</th>
                                        <th className="px-6 py-5 text-left text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Tanggal</th>
                                        <th className="px-6 py-5 text-center text-lg font-bold text-white tracking-wider border-b-4 border-yellow-400">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {documents.data.map((doc, index) => {
                                        // Kalkulasi nomor urut tabel berdasarkan pagination
                                        const rowIndex = (documents.current_page - 1) * documents.per_page + index + 1;
                                        
                                        return (
                                        <tr key={doc.id} className={index % 2 === 0 ? 'bg-white hover:bg-yellow-50' : 'bg-gray-100 hover:bg-yellow-50'}>
                                            <td className="px-6 py-5 whitespace-nowrap text-center text-lg font-bold text-gray-900 border border-gray-300">{rowIndex}</td>
                                            <td className="px-6 py-5 whitespace-nowrap text-lg font-bold text-gray-900 border border-gray-300">{doc.document_number}</td>
                                            <td className="px-6 py-5 text-lg font-semibold text-gray-800 border border-gray-300">{doc.title}</td>
                                            <td className="px-6 py-5 text-lg text-gray-700 border border-gray-300">
                                                <span className="block font-bold text-blue-800">{doc.type.name}</span>
                                                <span className="block text-base text-gray-600">{doc.department.name}</span>
                                            </td>
                                            <td className="px-6 py-5 whitespace-nowrap text-lg font-bold text-gray-700 border border-gray-300">{doc.document_date}</td>
                                            <td className="px-6 py-5 whitespace-nowrap text-center border border-gray-300">
                                                <a href={route('documents.show', doc.id)} target="_blank" rel="noreferrer" className="inline-block text-white bg-blue-700 hover:bg-blue-900 font-bold py-3 px-6 rounded-lg shadow-md border-b-4 border-blue-900 active:border-b-0 active:mt-1">
                                                    LIHAT / UNDUH
                                                </a>
                                            </td>
                                        </tr>
                                        );
                                    })}
                                    {documents.data.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-10 text-center text-2xl text-gray-500 font-bold border border-gray-300 bg-gray-50">
                                                Tidak ada naskah ditemukan.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {documents.links && documents.links.length > 3 && (
                            <div className="p-6 bg-white border-t border-gray-200 flex flex-wrap justify-center gap-2">
                                {documents.links.map((link, index) => (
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
