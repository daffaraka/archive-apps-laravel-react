import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, Label } from 'recharts';

export default function Dashboard({ metrics, chartData }) {
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#E06666'];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold leading-tight text-gray-800">
                    Dasbor Analitik
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Badges Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 shadow-lg rounded-xl border-l-8 border-[#005EAA] flex flex-col justify-center">
                            <h3 className="text-xl font-bold text-gray-600 mb-2">Total Seluruh Naskah</h3>
                            <p className="text-4xl font-black text-[#005EAA]">{metrics.total_documents}</p>
                        </div>
                        <div className="bg-white p-6 shadow-lg rounded-xl border-l-8 border-green-500 flex flex-col justify-center">
                            <h3 className="text-xl font-bold text-gray-600 mb-2">Naskah Baru (Bulan Ini)</h3>
                            <p className="text-4xl font-black text-green-600">{metrics.documents_this_month}</p>
                        </div>
                    </div>

                    {/* Donut Chart Section */}
                    <div className="bg-white p-8 shadow-lg rounded-xl border-t-8 border-yellow-400">
                        <h3 className="text-2xl font-bold text-[#005EAA] mb-6 text-center">Komposisi Naskah per Bidang</h3>
                        <div className="w-full h-[400px]">
                            {chartData && chartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={chartData}
                                            innerRadius={110}
                                            outerRadius={150}
                                            paddingAngle={5}
                                            dataKey="value"
                                            nameKey="name"
                                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        >
                                            {chartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                            <Label 
                                                value={metrics.total_documents} 
                                                position="centerBottom" 
                                                className="text-3xl font-black" 
                                                fill="#005EAA" 
                                                dy={-5}
                                            />
                                            <Label 
                                                value="Naskah" 
                                                position="centerTop" 
                                                className="text-base font-bold" 
                                                fill="#6b7280"
                                                dy={20}
                                            />
                                        </Pie>
                                        <Tooltip formatter={(value) => [`${value} Naskah`, 'Jumlah']} itemStyle={{ fontWeight: 'bold' }} />
                                        <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontWeight: 'bold', fontSize: '16px' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex h-full items-center justify-center text-gray-500 font-bold text-2xl">
                                    Belum ada data naskah.
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
