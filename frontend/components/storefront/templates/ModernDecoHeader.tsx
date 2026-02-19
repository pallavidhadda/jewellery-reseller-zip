'use client';

import { useState } from 'react';
import { ShoppingBag, Menu, X, Search, Landmark } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/api';

interface HeaderProps {
    store: any;
    primaryColor: string;
    cartItemCount: number;
    setCartOpen: (open: boolean) => void;
}

export function ModernDecoHeader({ store, primaryColor, cartItemCount, setCartOpen }: HeaderProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'Boutique', href: `/store/${store.store.slug}` },
        { label: 'Manifesto', href: `/store/${store.store.slug}/about` },
        { label: 'Contact', href: `/store/${store.store.slug}/contact` }
    ];

    return (
        <>
            <div className="text-[#070B14] py-1.5 overflow-hidden whitespace-nowrap border-b sticky top-0 z-[51]" style={{ backgroundColor: primaryColor, borderColor: primaryColor }}>
                <div className="flex animate-marquee gap-12 text-[10px] font-bold uppercase tracking-[0.4em]">
                    {Array(10).fill(null).map((_, i) => (
                        <span key={i}>Sophistication Reimagined • Art Deco Heritage • Modern Precision</span>
                    ))}
                </div>
            </div>

            <header className="sticky top-[30px] z-40 bg-[#070B14]/90 backdrop-blur-md border-b" style={{ borderColor: `${primaryColor}33` }}>
                <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                    <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(true)} style={{ color: primaryColor }}>
                        <Menu size={24} />
                    </button>

                    <nav className="hidden lg:flex flex-1 items-center gap-8 text-[11px] uppercase tracking-[0.3em] font-bold">
                        {navItems.map(item => (
                            <Link key={item.label} href={item.href} className="hover:text-white transition-colors" style={{ color: primaryColor }}>
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex flex-col items-center flex-1">
                        {store.store.logo_url ? (
                            <Link href={`/store/${store.store.slug}`}>
                                <img src={api.getMediaUrl(store.store.logo_url)} alt={store.store.name} className="h-12 w-auto border-2 p-1" style={{ borderColor: primaryColor, boxShadow: `0 0 15px ${primaryColor}33` }} />
                            </Link>
                        ) : (
                            <Link href={`/store/${store.store.slug}`} className="border-[3px] px-6 py-1 relative" style={{ borderColor: primaryColor }}>
                                <span className="font-display text-3xl font-bold tracking-tighter text-white uppercase italic">{store.store.name}</span>
                                <div className="absolute -top-1 -left-1 w-2 h-2" style={{ backgroundColor: primaryColor }} />
                                <div className="absolute -bottom-1 -right-1 w-2 h-2" style={{ backgroundColor: primaryColor }} />
                            </Link>
                        )}
                    </div>

                    <div className="flex-1 flex items-center justify-end gap-8">
                        <button className="hidden sm:block hover:text-white transition-colors" style={{ color: primaryColor }}>
                            <Search size={22} strokeWidth={1.5} />
                        </button>
                        <button className="relative hover:text-white transition-colors" onClick={() => setCartOpen(true)} style={{ color: primaryColor }}>
                            <ShoppingBag size={22} strokeWidth={1.5} />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 w-5 h-5 text-[#070B14] text-[10px] font-bold flex items-center justify-center rounded-none transform rotate-45 shadow-lg" style={{ backgroundColor: primaryColor }}>
                                    <span className="-rotate-45">{cartItemCount}</span>
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Overlay Menu */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-[#070B14] flex flex-col p-12 overflow-hidden">
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `linear-gradient(90deg, ${primaryColor} 1px, transparent 1px), linear-gradient(${primaryColor} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
                    <button className="absolute top-8 right-8" onClick={() => setMobileMenuOpen(false)} style={{ color: primaryColor }}>
                        <X size={32} strokeWidth={1} />
                    </button>
                    <div className="flex-1 flex flex-col justify-center gap-12 relative z-10">
                        {navItems.map(item => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="text-5xl font-display font-black text-white text-left hover:text-opacity-80 transition-all uppercase italic tracking-tighter"
                                style={{ color: primaryColor }}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}
