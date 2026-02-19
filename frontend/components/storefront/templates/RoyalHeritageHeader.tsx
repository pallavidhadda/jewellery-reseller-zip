'use client';

import { useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import api from '@/lib/api';

interface HeaderProps {
    store: any;
    primaryColor: string;
    goldAccent: string;
    cartItemCount: number;
    setCartOpen: (open: boolean) => void;
}

export function RoyalHeritageHeader({ store, primaryColor, goldAccent, cartItemCount, setCartOpen }: HeaderProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'Collections', href: `/store/${store.store.slug}` },
        { label: 'About', href: `/store/${store.store.slug}/about` },
        { label: 'Contact', href: `/store/${store.store.slug}/contact` }
    ];

    return (
        <>
            <div className="text-white py-2 px-4 text-center sticky top-0 z-[51]" style={{ backgroundColor: primaryColor }}>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold">
                    Exquisite craftsmanship from the heart of Jaipur
                </p>
            </div>

            <header className="sticky top-[34px] z-40 bg-white/80 backdrop-blur-md border-b" style={{ borderColor: `${goldAccent}1a` }}>
                <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
                    <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(true)}>
                        <Menu size={24} />
                    </button>

                    <div className="flex-1 flex justify-center lg:justify-start">
                        {store.store.logo_url ? (
                            <div className="relative h-16 w-32">
                                <Link href={`/store/${store.store.slug}`}>
                                    <Image
                                        src={api.getMediaUrl(store.store.logo_url)}
                                        alt={store.store.name}
                                        fill
                                        className="object-contain"
                                        priority
                                    />
                                </Link>
                            </div>
                        ) : (
                            <Link href={`/store/${store.store.slug}`} className="flex flex-col items-center">
                                <span className="font-display text-2xl font-semibold tracking-tight" style={{ color: primaryColor }}>{store.store.name}</span>
                                <span className="text-[8px] uppercase tracking-[0.4em] font-bold" style={{ color: goldAccent }}>Heritage Jewelry</span>
                            </Link>
                        )}
                    </div>

                    <div className="hidden lg:flex flex-[2] items-center justify-center gap-8">
                        {navItems.map(item => (
                            <Link key={item.label} href={item.href} className="text-[11px] uppercase tracking-[0.2em] font-bold hover:opacity-70 transition-colors" style={{ color: primaryColor }}>
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex-1 flex items-center justify-end gap-6">
                        <button className="hidden sm:block hover:opacity-70 transition-colors" style={{ color: primaryColor }}>
                            <Search size={20} />
                        </button>
                        <button className="relative hover:opacity-70 transition-colors" onClick={() => setCartOpen(true)} style={{ color: primaryColor }}>
                            <ShoppingBag size={22} />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 text-white text-[8px] flex items-center justify-center rounded-full ring-2 ring-white" style={{ backgroundColor: primaryColor }}>
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[60] flex flex-col p-12 animate-fade-in" style={{ backgroundColor: primaryColor }}>
                    <button className="absolute top-8 right-8 text-white" onClick={() => setMobileMenuOpen(false)}>
                        <X size={32} />
                    </button>
                    <div className="flex-1 flex flex-col justify-center gap-8">
                        {navItems.map(item => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="text-3xl font-display text-white text-left transition-colors"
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
