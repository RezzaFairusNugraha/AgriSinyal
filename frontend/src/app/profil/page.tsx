'use client';

import React from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import {
    User,
    MapPin,
    Award,
    ChevronRight,
    Settings,
    LogOut,
    ShieldCheck,
    TrendingUp,
    CreditCard,
    FileText,
    CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilPage() {
    const creditScore = 82;
    const maxScore = 100;
    const percentage = (creditScore / maxScore) * 100;

    // Calculate stroke-dasharray for gauge
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <PageWrapper>
            <header className="mb-6 pt-2 flex justify-between items-center">
                <div>
                    <h2 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-1">PROFIL PETANI</h2>
                    <h1 className="text-3xl font-black text-primary">Akun Saya</h1>
                </div>
                <button className="p-3 bg-white border-2 border-gray-100 rounded-2xl text-gray-400 active:scale-95 transition-all">
                    <Settings size={24} />
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Farmer Identity */}
                <div className="bg-white border-2 border-gray-100 rounded-3xl p-8 shadow-sm flex flex-col sm:flex-row items-center gap-8 h-full">
                    <div className="relative">
                        <div className="w-32 h-32 bg-primary/10 rounded-3xl flex items-center justify-center text-primary border-4 border-white shadow-lg overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200&h=200"
                                alt="Farmer Identity"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-secondary text-primary p-2.5 rounded-xl shadow-md border-2 border-white">
                            <ShieldCheck size={20} strokeWidth={3} />
                        </div>
                    </div>
                    <div className="text-center sm:text-left">
                        <h3 className="text-3xl font-black text-gray-800 mb-1">Pak Rezza</h3>
                        <p className="text-gray-500 font-bold text-lg flex items-center justify-center sm:justify-start gap-2">
                            <MapPin size={18} className="text-primary" />
                            Gapoktan Lembang Jaya
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                            <Award size={14} />
                            Petani Gold
                        </div>
                    </div>
                </div>

                {/* Alternative Credit Score */}
                <section>
                    <div className="bg-primary text-white rounded-3xl p-8 shadow-xl relative overflow-hidden h-full">
                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-10 relative z-10 text-center md:text-left">
                            {/* SVG Gauge */}
                            <div className="relative flex-shrink-0">
                                <svg className="w-40 h-40 -rotate-90">
                                    <circle
                                        cx="80"
                                        cy="80"
                                        r="70"
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="12"
                                        fill="transparent"
                                    />
                                    <motion.circle
                                        cx="80"
                                        cy="80"
                                        r="70"
                                        stroke="#FFD700"
                                        strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={2 * Math.PI * 70}
                                        initial={{ strokeDashoffset: 2 * Math.PI * 70 }}
                                        animate={{ strokeDashoffset: (2 * Math.PI * 70) - (creditScore / 100) * (2 * Math.PI * 70) }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-black">{creditScore}</span>
                                    <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Skor</span>
                                </div>
                            </div>

                            <div className="flex-1">
                                <h4 className="text-2xl font-black mb-2 flex items-center justify-center md:justify-start gap-2">
                                    Status: Layak Kredit
                                    <CheckCircle2 className="text-secondary" size={24} />
                                </h4>
                                <p className="text-sm opacity-80 leading-relaxed max-w-xs mb-6">
                                    Berdasarkan transaksi jual beli dan kedisiplinan masa tanam Anda.
                                </p>

                                <div className="bg-white/10 p-4 rounded-2xl flex items-center gap-4 border border-white/10 backdrop-blur-sm">
                                    <TrendingUp className="text-secondary" size={24} />
                                    <p className="text-left text-[11px] font-bold leading-tight">
                                        Catatan transaksi aktif menaikkan skor Anda hingga 95.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Profile Menu */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    { icon: CreditCard, label: 'Kredit & Pinjaman', badge: 'Tawaran Baru' },
                    { icon: FileText, label: 'Laporan Panen', badge: '' },
                    { icon: User, label: 'Informasi Pribadi', badge: '' },
                    { icon: Award, label: 'Sertifikasi GAP', badge: 'Update' },
                ].map((item, idx) => (
                    <button
                        key={item.label}
                        className={`w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors border-b sm:border-r border-gray-50 last:border-0 grow group`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary/10 transition-colors">
                                <item.icon size={24} />
                            </div>
                            <span className="font-black text-gray-700">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            {item.badge && (
                                <span className="bg-red-100 text-red-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                                    {item.badge}
                                </span>
                            )}
                            <ChevronRight size={20} className="text-gray-300 group-hover:text-primary transition-colors" />
                        </div>
                    </button>
                ))}

                <button className="w-full p-6 flex items-center gap-4 text-red-500 hover:bg-red-50 transition-colors sm:col-span-2 xl:col-span-4 border-t border-gray-50">
                    <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                        <LogOut size={24} />
                    </div>
                    <span className="font-black">Keluar Akun</span>
                </button>
            </div>
        </PageWrapper>
    );
}
