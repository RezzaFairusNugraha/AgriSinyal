'use client';

import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Sprout, Loader2, CheckCircle2, MapPin, Minimize2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const recommendations = [
    { crop: 'Brokoli', score: 0.92, reason: 'Permintaan hotel tinggi, cuaca sejuk Lembang sangat cocok.', tag: 'Profit Tinggi' },
    { crop: 'Buncis Kenari', score: 0.88, reason: 'Masa tanam pendek, risiko hama rendah bulan ini.', tag: 'Cepat Panen' },
    { crop: 'Kubis Merah', score: 0.75, reason: 'Harga stabil di pasar wholesale Bandung.', tag: 'Lahan Luas' },
];

export default function RekomendasiPage() {
    const [loading, setLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [formData, setFormData] = useState({ lokasi: 'Lembang', luas: '' });

    const handleSuggest = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setShowResults(false);

        // Simulate AI processing
        setTimeout(() => {
            setLoading(false);
            setShowResults(true);
        }, 2500);
    };

    return (
        <PageWrapper>
            <header className="mb-6 pt-2">
                <h2 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-1">ASISTEN CERDAS</h2>
                <h1 className="text-3xl font-black text-primary">Saran Tanam</h1>
            </header>

            {/* Input Form */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-sm mb-8">
                <form onSubmit={handleSuggest} className="space-y-6">
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-black text-primary uppercase tracking-wider">
                            <MapPin size={18} />
                            Lokasi Lahan
                        </label>
                        <select
                            className="w-full bg-gray-50 border-2 border-gray-100 p-4 rounded-xl font-bold text-gray-700 outline-none focus:border-primary transition-all appearance-none"
                            value={formData.lokasi}
                            onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                        >
                            <option value="Lembang">Lembang</option>
                            <option value="Cisarua">Cisarua</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-black text-primary uppercase tracking-wider">
                            <Minimize2 size={18} />
                            Luas Lahan (m²)
                        </label>
                        <input
                            type="number"
                            placeholder="Contoh: 1000"
                            className="w-full bg-gray-50 border-2 border-gray-100 p-4 rounded-xl font-bold text-gray-700 outline-none focus:border-primary transition-all"
                            required
                            value={formData.luas}
                            onChange={(e) => setFormData({ ...formData, luas: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-green-800 disabled:bg-gray-300 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95 text-lg"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={24} />
                                Menganalisis...
                            </>
                        ) : (
                            <>
                                <Sparkles size={24} className="text-secondary" />
                                Cari Rekomendasi AI
                            </>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Section */}
            <AnimatePresence mode="wait">
                {loading && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="text-center py-12"
                    >
                        <div className="relative inline-block mb-4">
                            <div className="w-24 h-24 border-4 border-secondary border-t-primary rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Sprout size={32} className="text-primary" />
                            </div>
                        </div>
                        <p className="text-xl font-black text-primary">Processing AI...</p>
                        <p className="text-gray-500 font-bold">Menganalisis data cuaca & harga pasar</p>
                    </motion.div>
                )}

                {showResults && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4 flex items-center gap-3 mb-2">
                            <CheckCircle2 className="text-green-600" size={28} />
                            <h3 className="text-xl font-black text-gray-800">3 Saran Terbaik Untuk Anda</h3>
                        </div>

                        {recommendations.map((item, idx) => (
                            <motion.div
                                key={item.crop}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white border-2 border-primary/20 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 bg-secondary text-primary px-4 py-1 font-black text-[10px] uppercase rounded-bl-xl shadow-sm">
                                    {item.tag}
                                </div>

                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="text-2xl font-black text-primary mb-1">{item.crop}</h4>
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-0.5">
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <div key={i} className={`w-3 h-1 rounded-full ${i <= 4 ? 'bg-secondary' : 'bg-gray-200'}`}></div>
                                                ))}
                                            </div>
                                            <span className="text-xs font-bold text-gray-500">Skor: {item.score}</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-gray-800 font-bold bg-green-50/50 p-4 rounded-xl border border-primary/5">
                                    <span className="text-primary font-black block mb-1">Alasan:</span>
                                    {item.reason}
                                </p>

                                <button className="mt-6 w-full py-3 bg-gray-50 text-primary border-2 border-gray-100 rounded-xl font-black text-sm uppercase tracking-wide hover:bg-primary hover:text-white transition-all">
                                    Panduan Tanam Lengkap
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </PageWrapper>
    );
}
