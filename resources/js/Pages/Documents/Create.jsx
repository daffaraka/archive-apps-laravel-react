import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ types, departments }) {
    const { data, setData, post, processing, errors } = useForm({
        document_number: '',
        title: '',
        document_date: '',
        document_type_id: '',
        department_id: '',
        file: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('documents.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold leading-tight text-gray-800">
                    Tambah Arsip Naskah Baru
                </h2>
            }
        >
            <Head title="Tambah Arsip" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    
                    <div className="bg-white p-8 shadow-md sm:rounded-lg border-t-8 border-green-600">
                        <form onSubmit={submit} className="space-y-6">
                            
                            <div>
                                <label className="block text-xl font-bold text-gray-800 mb-2">Nomor Naskah</label>
                                <input 
                                    type="text" 
                                    className="w-full text-lg border-gray-400 rounded-md p-3 focus:ring-green-600 focus:border-green-600"
                                    value={data.document_number}
                                    onChange={e => setData('document_number', e.target.value)}
                                    placeholder="Masukkan Nomor Naskah Resmi"
                                />
                                {errors.document_number && <div className="text-red-600 text-base font-bold mt-2">{errors.document_number}</div>}
                            </div>

                            <div>
                                <label className="block text-xl font-bold text-gray-800 mb-2">Judul Naskah</label>
                                <input 
                                    type="text" 
                                    className="w-full text-lg border-gray-400 rounded-md p-3 focus:ring-green-600 focus:border-green-600"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="Masukkan Judul Naskah"
                                />
                                {errors.title && <div className="text-red-600 text-base font-bold mt-2">{errors.title}</div>}
                            </div>

                            <div>
                                <label className="block text-xl font-bold text-gray-800 mb-2">Tanggal Naskah</label>
                                <input 
                                    type="date" 
                                    className="w-full text-lg border-gray-400 rounded-md p-3 focus:ring-green-600 focus:border-green-600"
                                    value={data.document_date}
                                    onChange={e => setData('document_date', e.target.value)}
                                />
                                {errors.document_date && <div className="text-red-600 text-base font-bold mt-2">{errors.document_date}</div>}
                            </div>

                            <div>
                                <label className="block text-xl font-bold text-gray-800 mb-2">Jenis Naskah</label>
                                <select 
                                    className="w-full text-lg border-gray-400 rounded-md p-3 focus:ring-green-600 focus:border-green-600"
                                    value={data.document_type_id}
                                    onChange={e => setData('document_type_id', e.target.value)}
                                >
                                    <option value="">-- PILIH JENIS NASKAH --</option>
                                    {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                                {errors.document_type_id && <div className="text-red-600 text-base font-bold mt-2">{errors.document_type_id}</div>}
                            </div>

                            <div>
                                <label className="block text-xl font-bold text-gray-800 mb-2">Bidang / Sektor</label>
                                <select 
                                    className="w-full text-lg border-gray-400 rounded-md p-3 focus:ring-green-600 focus:border-green-600"
                                    value={data.department_id}
                                    onChange={e => setData('department_id', e.target.value)}
                                >
                                    <option value="">-- PILIH BIDANG --</option>
                                    {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                                </select>
                                {errors.department_id && <div className="text-red-600 text-base font-bold mt-2">{errors.department_id}</div>}
                            </div>

                            <div className="bg-gray-100 p-6 rounded-md border-2 border-dashed border-gray-400">
                                <label className="block text-xl font-bold text-gray-800 mb-2">File PDF Naskah</label>
                                <p className="text-gray-600 mb-4 text-base">Hanya menerima file berformat .pdf (Maks. 10 MB)</p>
                                <input 
                                    type="file" 
                                    accept=".pdf"
                                    className="w-full text-lg bg-white border border-gray-300 p-2 rounded-md"
                                    onChange={e => setData('file', e.target.files[0])}
                                />
                                {errors.file && <div className="text-red-600 text-base font-bold mt-2">{errors.file}</div>}
                            </div>

                            <div className="flex gap-4 pt-6 border-t border-gray-300">
                                <Link href={route('documents.index')} className="w-1/3 text-center bg-gray-500 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-md text-lg">
                                    BATAL
                                </Link>
                                <button type="submit" disabled={processing} className="w-2/3 bg-green-600 hover:bg-green-800 text-white font-bold py-4 px-6 rounded-md text-xl shadow-lg">
                                    {processing ? 'MENGUNGGAH...' : 'SIMPAN ARSIP'}
                                </button>
                            </div>

                        </form>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
