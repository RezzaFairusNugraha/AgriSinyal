import Link from 'next/link';
import { ArrowRight, Leaf } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-b from-white via-green-50 to-emerald-100 text-gray-800 text-center">
      <div className="mb-8 p-4 bg-primary rounded-full shadow-lg">
        <Leaf size={64} className="text-white" />
      </div>

      <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-6 leading-tight max-w-4xl text-primary">
        AgriSinyal:<br /> Tanam Tepat,<br /> Untung Berlipat.
      </h1>

      <p className="text-lg md:text-2xl text-gray-600 max-w-xs md:max-w-2xl mx-auto mb-12">
        Platform digital cerdas untuk petani Cisarua-Lembang. Solusi tepat untuk harga dan rekomendasi tanam.
      </p>

      <Link
        href="/dashboard"
        className="w-full max-w-xs md:max-w-md bg-primary hover:bg-green-800 text-white font-black py-5 px-10 rounded-2xl flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95 text-xl md:text-2xl"
      >
        Mulai Sekarang
        <ArrowRight size={28} />
      </Link>

      <div className="mt-12 text-sm text-gray-400">
        © 2026 AgriSinyal Team
      </div>
    </div>
  );
}
