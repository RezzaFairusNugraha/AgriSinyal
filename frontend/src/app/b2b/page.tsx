'use client';

import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Store, ShoppingCart, Send, CheckCircle2, History, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const buyerRequests = [
    { id: 1, buyer: 'Resto Asep Stroberi', item: 'Selada Keriting', quantity: '100kg', price: '12.500', deadline: '2 Hari lagi', urgent: true },
    { id: 2, buyer: 'RM Alas Daun', item: 'Cabe Rawit', quantity: '50kg', price: '68.000', deadline: 'Besok', urgent: true },
    { id: 3, buyer: 'Hotel Lembang Asri', item: 'Brokoli Super', quantity: '200kg', price: '18.000', deadline: '5 Hari lagi', urgent: false },
    { id: 4, buyer: 'Pasar Modern Bandung', item: 'Buncis', quantity: '500kg', price: '11.000', deadline: '1 Minggu', urgent: false },
];

export default function B2BPage() {
    const [toast, setToast] = useState<{ show: boolean, msg: string }>({ show: false, msg: '' });

    const sendOffer = (buyer: string) => {
        setToast({ show: true, msg: `Penawaran Anda terkirim ke ${buyer}!` });
        setTimeout(() => setToast({ show: false, msg: '' }), 3000);
    };

    return (
        <PageWrapper>
            <header className="mb-6 pt-2">
                <h2 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-1">AKSES PASAR</h2>
                <h1 className="text-3xl font-black text-primary">Permintaan B2B</h1>
            </header>

            {/* Tabs / Info */}
            <div className="flex gap-4 mb-8">
                <button className="flex-1 bg-primary text-white py-3 rounded-2xl font-black flex items-center justify-center gap-2 shadow-md">
                    <ShoppingCart size={20} />
                    Cari Order
                </button>
                <button className="flex-1 bg-white text-gray-400 border-2 border-gray-100 py-3 rounded-2xl font-black flex items-center justify-center gap-2">
                    <History size={20} />
                    Riwayat
                </button>
            </div>

            {/* Stats Summary */}
            <div className="bg-secondary/10 border-2 border-secondary/50 rounded-3xl p-6 mb-8 flex items-center gap-4 md:gap-8">
                <div className="bg-secondary p-4 rounded-2xl text-primary shadow-sm">
                    <Info size={28} />
                </div>
                <div>
                    <p className="text-primary font-black text-xl md:text-2xl">4 Permintaan Baru Hari Ini</p>
                    <p className="text-primary/70 text-xs md:text-sm font-bold uppercase tracking-widest">Potensi Pendapatan: Rp12.000.000+</p>
                </div>
            </div>

            {/* Request List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {buyerRequests.map((req, idx) => (
                    <motion.div
                        key={req.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-sm hover:border-primary/20 transition-all relative overflow-hidden group"
                    >
                        {req.urgent && (
                            <div className="absolute top-0 right-0 bg-red-500 text-white px-3 py-1 text-[10px] font-black uppercase rounded-bl-xl flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                Urgent
                            </div>
                        )}

                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-primary border-2 border-gray-50">
                                <Store size={28} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-black text-xl text-gray-800 group-hover:text-primary transition-colors">{req.buyer}</h3>
                                <p className="text-gray-500 font-bold text-sm">Butuh: <span className="text-primary">{req.item}</span></p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Jumlah</p>
                                <p className="font-black text-primary">{req.quantity}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Harga Beli</p>
                                <p className="font-black text-primary">Rp{req.price}/kg</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <p className="text-xs font-bold text-gray-400 underline decoration-secondary decoration-2 underline-offset-4">
                                Deadline: {req.deadline}
                            </p>
                            <button
                                onClick={() => sendOffer(req.buyer)}
                                className="bg-primary text-white px-6 py-3 rounded-xl font-black text-sm flex items-center gap-2 hover:bg-green-800 transition-all active:scale-95 shadow-md"
                            >
                                Kirim Penawaran
                                <Send size={16} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Toast Notification */}
            <AnimatePresence>
                {toast.show && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="fixed bottom-24 left-4 right-4 bg-primary text-white p-5 rounded-2xl shadow-2xl z-[100] border-2 border-secondary/30 flex items-center gap-4"
                    >
                        <div className="bg-secondary p-2 rounded-full text-primary">
                            <CheckCircle2 size={24} />
                        </div>
                        <p className="font-black text-base">{toast.msg}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageWrapper>
    );
}
