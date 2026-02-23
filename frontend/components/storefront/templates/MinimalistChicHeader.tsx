'use client';

import { useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/api';

interface HeaderProps {
    store: any;
    brandColor: string;
    cartItemCount: number;
    setCartOpen: (open: boolean) => void;
}

export function MinimalistChicHeader({ store, brandColor, cartItemCount, setCartOpen }: HeaderProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'Shop', href: `/store/${store.store.slug}` },
        { label: 'About', href: `/store/${store.store.slug}/about` },
        { label: 'Contact', href: `/store/${store.store.slug}/contact` }
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-neutral-100">
            <div className="max-w-[1800px] mx-auto px-8 lg:px-12 h-20 flex items-center justify-between">
                <button className="lg:hidden p-2 text-neutral-500" onClick={() => setMobileMenuOpen(true)}>
                    <Menu size={20} strokeWidth={1.5} />
                </button>

                <nav className="hidden lg:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-medium">
                    {navItems.map(item => (
                        <Link key={item.label} href={item.href} className="hover:opacity-70 transition-colors" style={{ color: brandColor }}>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="absolute left-1/2 -translate-x-1/2">
                    {store.store.logo_url ? (
                        <Link href={`/store/${store.store.slug}`}>
                            <img src={api.getMediaUrl(store.store.logo_url)} alt={store.store.name} className="h-8 w-auto grayscale" />
                        </Link>
                    ) : (
                        <Link href={`/store/${store.store.slug}`} className="text-lg font-bold uppercase tracking-[0.3em] font-mono" style={{ color: brandColor }}>
                            {store.store.name}
                        </Link>
                    )}
                </div>

                <div className="flex items-center gap-8">
                    <button className="text-neutral-400 hover:text-neutral-900 transition-colors">
                        <Search size={18} strokeWidth={1.5} />
                    </button>
                    <button className="relative text-neutral-400 hover:text-neutral-900 transition-colors" onClick={() => setCartOpen(true)}>
                        <ShoppingBag size={18} strokeWidth={1.5} />
                        {cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-2 text-[9px] font-bold" style={{ color: brandColor }}>
                                ({cartItemCount})
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-white flex flex-col p-12">
                    <button className="absolute top-8 right-12 text-neutral-900" onClick={() => setMobileMenuOpen(false)}>
                        <X size={20} strokeWidth={1} />
                    </button>
                    <div className="flex-1 flex flex-col justify-center gap-10">
                        {navItems.map(item => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="text-2xl font-light tracking-tight text-neutral-900 text-left border-b border-neutral-50 pb-4"
                                style={{ color: brandColor }}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
