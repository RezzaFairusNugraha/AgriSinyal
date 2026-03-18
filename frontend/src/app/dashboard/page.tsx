'use client';

import React from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import {
    TrendingUp,
    TrendingDown,
    AlertCircle,
    Sprout,
    ChevronRight,
    TrendingUp as TrendUpIcon
} from 'lucide-react';
import {
    LineChart,
    Line,
    ResponsiveContainer,
    YAxis,
    XAxis,
    Tooltip
} from 'recharts';

const priceData = [
    { day: 'Sen', price: 62000 },
    { day: 'Sel', price: 63500 },
    { day: 'Rab', price: 61000 },
    { day: 'Kam', price: 64500 },
    { day: 'Jum', price: 66000 },
    { day: 'Sab', price: 65000 },
    { day: 'Min', price: 64020 },
];

const commodities = [
    { name: 'Cabe Merah', price: '64.020', unit: 'kg', trend: 'up', color: 'text-red-600' },
    { name: 'Bawang Merah', price: '75.000', unit: 'kg', trend: 'up', color: 'text-purple-600' },
    { name: 'Tomat', price: '22.000', unit: 'kg', trend: 'down', color: 'text-orange-500' },
];

export default function DashboardPage() {
    return (
        <PageWrapper>
            {/* Header */}
            <header className="mb-6 pt-2">
                <h2 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-1">DASHBOARD PETANI</h2>
                <h1 className="text-3xl font-black text-primary">AgriSinyal</h1>
            </header>

            {/* Alert Banner */}
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-2xl shadow-sm flex items-start gap-3">
                <AlertCircle className="text-red-500 flex-shrink-0 mt-1" size={24} />
                <div>
                    <p className="text-red-800 font-bold text-lg">💡 Info Pasar Penting</p>
                    <p className="text-red-700">🚨 Stok Tomat Menipis di Pasar Caringin! Harga naik 15% sejak pagi tadi.</p>
                </div>
            </div>

            {/* Price Summary */}
            <section className="mb-8">
                <div className="flex justify-between items-end mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Ringkasan Harga</h3>
                    <span className="text-sm text-gray-500 font-medium italic">Update: 13:10 WIB</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {commodities.map((item) => (
                        <div key={item.name} className="bg-white border-2 border-gray-100 rounded-2xl p-4 flex justify-between items-center shadow-sm hover:border-primary/30 transition-colors">
                            <div>
                                <p className="text-gray-500 font-bold text-sm">{item.name}</p>
                                <p className={`text-2xl font-black ${item.color}`}>Rp{item.price}<span className="text-sm text-gray-400 font-normal">/{item.unit}</span></p>
                            </div>
                            <div className={`flex items-center gap-1 font-bold ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                {item.trend === 'up' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                                {item.trend === 'up' ? '+2.4%' : '-1.2%'}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Mini Trend Chart */}
            <section className="mb-8 bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <TrendUpIcon className="text-primary" size={24} />
                        <h3 className="text-lg font-bold text-gray-800">Tren Cabe Merah</h3>
                    </div>
                    <span className="text-xs font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full uppercase">7 Hari Terakhir</span>
                </div>
                <div className="h-48 w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={priceData}>
                            <XAxis dataKey="day" hide />
                            <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                labelStyle={{ fontWeight: 'bold' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="price"
                                stroke="#2D5A27"
                                strokeWidth={4}
                                dot={{ fill: '#2D5A27', r: 4 }}
                                activeDot={{ r: 8, stroke: '#FFD700', strokeWidth: 2 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-between mt-4 text-xs font-bold text-gray-400 px-2 uppercase tracking-tighter">
                    <span>Sen</span>
                    <span>Sel</span>
                    <span>Rab</span>
                    <span>Kam</span>
                    <span>Jum</span>
                    <span>Sab</span>
                    <span>Min</span>
                </div>
            </section>

            {/* Next Crop Suggestion */}
            <section className="mb-20">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Saran Tanam Berikutnya</h3>
                <div className="bg-primary text-white rounded-3xl p-6 relative overflow-hidden shadow-lg group">
                    <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                        <Sprout size={120} />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-secondary text-primary text-[10px] font-black px-2 py-0.5 rounded-full uppercase">REKOMENDASI AI</span>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-secondary"></div>)}
                                </div>
                            </div>

                            <h4 className="text-3xl md:text-5xl font-black mb-1">Buncis</h4>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-secondary text-lg md:text-2xl font-bold">Skor Peluang: 0.87</span>
                                <span className="text-xs md:text-sm opacity-70">Sangat Tinggi</span>
                            </div>

                            <p className="text-sm md:text-base opacity-90 leading-relaxed mb-6 md:mb-0 border-l-2 border-secondary/50 pl-3 max-w-xl">
                                Kebutuhan pasar Lembang meningkat 20% untuk bulan depan. Cuaca diprediksi stabil sesuai pola tanam ideal.
                            </p>
                        </div>

                        <button className="w-full md:w-auto md:px-10 bg-white text-primary font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md">
                            Lihat Detail Analisis
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}
