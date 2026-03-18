'use client';

import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Search, ArrowUpDown, Filter, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

const marketData = [
    { commodity: 'Cabe Merah', market: 'Caringin', price: 64020, trend: 'up', change: '+2.4%' },
    { commodity: 'Cabe Merah', market: 'Lembang', price: 61500, trend: 'up', change: '+1.8%' },
    { commodity: 'Bawang Merah', market: 'Caringin', price: 75000, trend: 'up', change: '+5.1%' },
    { commodity: 'Bawang Merah', market: 'Lembang', price: 72000, trend: 'down', change: '-1.2%' },
    { commodity: 'Tomat', market: 'Caringin', price: 22000, trend: 'down', change: '-15%' },
    { commodity: 'Tomat', market: 'Lembang', price: 18500, trend: 'down', change: '-10%' },
    { commodity: 'Buncis', market: 'Caringin', price: 12000, trend: 'stable', change: '0%' },
    { commodity: 'Buncis', market: 'Lembang', price: 10500, trend: 'stable', change: '0%' },
    { commodity: 'Selada', market: 'Caringin', price: 14000, trend: 'up', change: '+2.2%' },
    { commodity: 'Selada', market: 'Lembang', price: 12500, trend: 'up', change: '+1.5%' },
];

export default function HargaPage() {
    const [search, setSearch] = useState('');

    const filteredData = marketData.filter(item =>
        item.commodity.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <PageWrapper>
            <header className="mb-6 pt-2">
                <h2 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-1">MONITOR PASAR</h2>
                <h1 className="text-3xl font-black text-primary">Info Harga</h1>
            </header>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Cari komoditas..."
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-primary outline-none transition-all text-gray-700 font-bold"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <button className="bg-white border-2 border-gray-100 p-4 rounded-2xl text-primary active:scale-95 transition-all flex items-center justify-center gap-2 md:px-8">
                    <Filter size={24} />
                    <span className="md:hidden font-bold">Filter</span>
                </button>
            </div>

            {/* Comparison Toggle / Info */}
            <div className="bg-secondary/10 border-2 border-secondary/50 rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary shadow-sm">
                        <ArrowUpDown size={24} />
                    </div>
                    <div>
                        <p className="font-black text-xl text-primary leading-tight">Selisih Harga</p>
                        <p className="text-sm text-primary/70">Caringin vs Lembang (Update: Hari ini)</p>
                    </div>
                </div>
                <div className="text-center sm:text-right bg-white/50 px-6 py-2 rounded-xl backdrop-blur-sm border border-secondary/20">
                    <p className="text-xl font-black text-primary">Rata-rata: 12%</p>
                    <p className="text-[10px] uppercase font-bold text-primary/60 tracking-widest">Lebih Tinggi di Caringin</p>
                </div>
            </div>

            {/* Price Table */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm mb-20">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b-2 border-gray-100">
                                <th className="px-5 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Komoditas</th>
                                <th className="px-5 py-4 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Pasar</th>
                                <th className="px-5 py-4 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Harga/Kg</th>
                                <th className="px-5 py-4 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Tren</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item, idx) => (
                                <tr key={`${item.commodity}-${item.market}-${idx}`} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                    <td className="px-5 py-5">
                                        <p className="font-black text-primary">{item.commodity}</p>
                                    </td>
                                    <td className="px-5 py-5 text-center">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-[10px] font-black uppercase",
                                            item.market === 'Caringin' ? "bg-blue-100 text-blue-600" : "bg-orange-100 text-orange-600"
                                        )}>
                                            {item.market}
                                        </span>
                                    </td>
                                    <td className="px-5 py-5 text-right">
                                        <p className="font-black text-gray-700">Rp{item.price.toLocaleString('id-ID')}</p>
                                    </td>
                                    <td className="px-5 py-5 text-right">
                                        <div className={cn(
                                            "flex items-center justify-end gap-1 font-bold",
                                            item.trend === 'up' ? "text-green-600" : item.trend === 'down' ? "text-red-600" : "text-gray-400"
                                        )}>
                                            {item.trend === 'up' ? <TrendingUp size={16} /> : item.trend === 'down' ? <TrendingDown size={16} /> : <Minus size={16} />}
                                            <span className="text-xs">{item.change}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </PageWrapper>
    );
}
