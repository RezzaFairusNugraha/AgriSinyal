'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BarChart2, Lightbulb, Users, User, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    { name: 'Home', href: '/dashboard', icon: Home },
    { name: 'Harga', href: '/harga', icon: BarChart2 },
    { name: 'Rekomendasi', href: '/rekomendasi', icon: Lightbulb },
    { name: 'B2B', href: '/b2b', icon: Users },
    { name: 'Profil', href: '/profil', icon: User },
];

export function Navbar() {
    const pathname = usePathname();

    // Hide navbar on landing page
    if (pathname === '/') return null;

    return (
        <nav className="sticky top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b-4 border-primary z-50 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between h-16 px-4 md:px-8 lg:px-12">
                {/* Brand */}
                <Link href="/dashboard" className="flex items-center gap-2 flex-shrink-0">
                    <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                        <Leaf size={20} className="text-white" />
                    </div>
                    <span className="text-lg font-black text-primary hidden sm:inline">AgriSinyal</span>
                </Link>

                {/* Nav Items */}
                <div className="flex items-center gap-1 sm:gap-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 active:scale-95",
                                    isActive
                                        ? "bg-primary text-white shadow-md"
                                        : "text-gray-500 hover:bg-gray-100 hover:text-primary"
                                )}
                            >
                                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                                <span className={cn(
                                    "text-xs font-bold uppercase tracking-wider hidden md:inline",
                                    isActive ? "text-white" : "text-gray-500"
                                )}>
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
