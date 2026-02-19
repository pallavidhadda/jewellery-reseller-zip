'use client';

import { useState } from 'react';
import { ShoppingBag, Menu, X, Search, Leaf } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/api';

interface HeaderProps {
    store: any;
    primaryColor: string;
    accentColor: string;
    cartItemCount: number;
    setCartOpen: (open: boolean) => void;
}

export function ArtisanBloomHeader({ store, primaryColor, accentColor, cartItemCount, setCartOpen }: HeaderProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'Boutique', href: `/store/${store.store.slug}` },
        { label: 'Artisan Story', href: `/store/${store.store.slug}/about` },
        { label: 'Contact', href: `/store/${store.store.slug}/contact` }
    ];

    return (
        <>
            <div className="py-2.5 text-[10px] uppercase tracking-[0.25em] font-medium text-center sticky top-0 z-[51]" style={{ backgroundColor: primaryColor, color: `${accentColor}cc` }}>
                Inspired by the delicate geometry of nature
            </div>

            <header className="sticky top-[34px] z-40 bg-white/90 backdrop-blur-md border-b border-[#1E3A34]/5">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(true)} style={{ color: primaryColor }}>
                        <Menu size={22} />
                    </button>

                    <nav className="hidden lg:flex items-center gap-10 text-[11px] uppercase tracking-widest font-bold">
                        {navItems.map(item => (
                            <Link key={item.label} href={item.href} className="transition-colors border-b border-transparent hover:opacity-70" style={{ color: primaryColor }}>
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex flex-col items-center">
                        {store.store.logo_url ? (
                            <Link href={`/store/${store.store.slug}`}>
                                <img src={api.getMediaUrl(store.store.logo_url)} alt={store.store.name} className="h-10 w-auto" />
                            </Link>
                        ) : (
                            <Link href={`/store/${store.store.slug}`} className="flex flex-col items-center">
                                <span className="font-display text-2xl font-semibold tracking-tight" style={{ color: primaryColor }}>{store.store.name}</span>
                                <div className="flex items-center gap-2 -mt-1">
                                    <div className="h-px w-3" style={{ backgroundColor: accentColor }} />
                                    <Leaf size={8} style={{ color: accentColor }} />
                                    <div className="h-px w-3" style={{ backgroundColor: accentColor }} />
                                </div>
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="hover:opacity-70 transition-colors" style={{ color: primaryColor }}>
                            <Search size={20} />
                        </button>
                        <button className="relative hover:opacity-70 transition-colors" onClick={() => setCartOpen(true)} style={{ color: primaryColor }}>
                            <ShoppingBag size={20} />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full border border-white" style={{ backgroundColor: accentColor, color: primaryColor }}>
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[60] flex flex-col p-12 transition-all duration-500" style={{ backgroundColor: primaryColor }}>
                    <button className="absolute top-8 right-8 text-white/60" onClick={() => setMobileMenuOpen(false)}>
                        <X size={28} />
                    </button>
                    <div className="flex-1 flex flex-col justify-center gap-12">
                        {navItems.map(item => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="text-4xl font-display text-white text-left transition-colors leading-[1.1]"
                                style={{ color: 'white' }}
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
