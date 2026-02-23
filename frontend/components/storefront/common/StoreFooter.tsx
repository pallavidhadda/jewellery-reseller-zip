'use client';

import Link from 'next/link';
import { useStorefront } from '@/lib/contexts/StorefrontContext';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, Leaf } from 'lucide-react';

export const StoreFooter = () => {
    const { store, theme } = useStorefront();
    const primaryColor = store?.store?.accent_color || store?.store?.primary_color || '#111';

    const renderFooter = () => {
        switch (theme.toLowerCase()) {
            case 'heritage':
            case 'royal':
                return (
                    <footer className="bg-[var(--theme-primary)] text-[var(--theme-accent)] pt-24 pb-12">
                        <div className="max-w-7xl mx-auto px-6 lg:px-10">
                            <div className="grid md:grid-cols-4 gap-16 mb-20 border-b border-[var(--theme-accent)]/10 pb-20">
                                <div className="md:col-span-2 space-y-8">
                                    <h3 className="font-display text-3xl italic tracking-tight">{store?.store?.name}</h3>
                                    <p className="text-[var(--theme-accent)]/60 font-light leading-relaxed max-w-sm">
                                        {store?.config?.footer_text || "Preserving the timeless artistry of Jaipur's royal heritage through hand-crafted fine jewelry."}
                                    </p>
                                    <div className="flex gap-4">
                                        {store?.config?.social_links?.instagram && <a href={store.config.social_links.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 border border-[var(--theme-accent)]/20 flex items-center justify-center rounded-full hover:bg-[var(--theme-accent)] hover:text-[var(--theme-primary)] transition-all"><Instagram size={18} /></a>}
                                        {store?.config?.social_links?.facebook && <a href={store.config.social_links.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 border border-[var(--theme-accent)]/20 flex items-center justify-center rounded-full hover:bg-[var(--theme-accent)] hover:text-[var(--theme-primary)] transition-all"><Facebook size={18} /></a>}
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em]">Quick Links</h4>
                                    <ul className="space-y-4 text-sm font-light text-[var(--theme-accent)]/60">
                                        <li><Link href={`/store/${store?.store?.slug}`} className="hover:text-[var(--theme-accent)] transition-colors">Collection</Link></li>
                                        <li><Link href={`/store/${store?.store?.slug}/about`} className="hover:text-[var(--theme-accent)] transition-colors">Our Heritage</Link></li>
                                        <li><Link href={`/store/${store?.store?.slug}/contact`} className="hover:text-[var(--theme-accent)] transition-colors">Concierge</Link></li>
                                    </ul>
                                </div>
                                <div className="space-y-6">
                                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em]">Atelier</h4>
                                    <ul className="space-y-4 text-sm font-light text-[var(--theme-accent)]/60">
                                        {store?.store?.address && <li className="flex gap-3"><MapPin size={14} className="shrink-0" /> {store.store.address}</li>}
                                        {store?.store?.phone && <li className="flex gap-3"><Phone size={14} className="shrink-0" /> {store.store.phone}</li>}
                                        {store?.store?.email && <li className="flex gap-3"><Mail size={14} className="shrink-0" /> {store.store.email}</li>}
                                    </ul>
                                </div>
                            </div>
                            <div className="text-center text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--theme-accent)]/30">
                                © {new Date().getFullYear()} {store?.store?.name} • Handcrafted in India
                            </div>
                        </div>
                    </footer>
                );

            case 'chic':
            case 'minimalist':
                return (
                    <footer className="bg-white border-t border-neutral-100 py-24">
                        <div className="max-w-7xl mx-auto px-8 lg:px-12">
                            <div className="grid md:grid-cols-4 gap-12 mb-20">
                                <div className="md:col-span-2">
                                    <h1 className="text-2xl font-light tracking-tighter mb-8 italic uppercase">{store?.store?.name}.</h1>
                                    <div className="flex gap-8 text-neutral-400">
                                        {store?.config?.social_links?.instagram && <a href={store.config.social_links.instagram} target="_blank" rel="noreferrer" className="hover:text-black transition-colors"><Instagram size={20} /></a>}
                                        {store?.config?.social_links?.facebook && <a href={store.config.social_links.facebook} target="_blank" rel="noreferrer" className="hover:text-black transition-colors"><Facebook size={20} /></a>}
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <h4 className="text-[9px] font-bold uppercase tracking-widest text-neutral-300">Explore</h4>
                                    <ul className="space-y-4 text-sm font-light">
                                        <li><Link href={`/store/${store?.store?.slug}`} className="hover:opacity-50 transition-opacity">Shop</Link></li>
                                        <li><Link href={`/store/${store?.store?.slug}/about`} className="hover:opacity-50 transition-opacity">About</Link></li>
                                        <li><Link href={`/store/${store?.store?.slug}/contact`} className="hover:opacity-50 transition-opacity">Contact</Link></li>
                                    </ul>
                                </div>
                                <div className="space-y-6">
                                    <h4 className="text-[9px] font-bold uppercase tracking-widest text-neutral-300">Newsletter</h4>
                                    <div className="flex border-b border-neutral-200 pb-2">
                                        <input type="email" placeholder="Email" className="bg-transparent text-sm w-full outline-none font-light" />
                                        <button className="text-[10px] font-bold uppercase tracking-widest ml-4">Join</button>
                                    </div>
                                </div>
                            </div>
                            <div className="text-[10px] text-neutral-300 uppercase tracking-[0.4em]">
                                All rights reserved {new Date().getFullYear()} © {store?.store?.name}
                            </div>
                        </div>
                    </footer>
                );

            case 'bloom':
            case 'artisan':
                return (
                    <footer className="bg-[var(--theme-primary)] text-white rounded-t-[3rem] pt-24 pb-12">
                        <div className="max-w-7xl mx-auto px-6 lg:px-10">
                            <div className="grid md:grid-cols-4 gap-16 mb-20">
                                <div className="md:col-span-2 space-y-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-[var(--theme-secondary)]/10 rounded-full flex items-center justify-center">
                                            <Leaf size={20} className="text-[var(--theme-accent)]" />
                                        </div>
                                        <h3 className="font-display text-2xl font-medium">{store?.store?.name}</h3>
                                    </div>
                                    <p className="text-white/60 font-light leading-relaxed max-w-sm">
                                        {store?.config?.footer_text || store?.store?.description || "Crating botanical-inspired jewelry where every piece tells a story of nature's beauty."}
                                    </p>
                                </div>
                                <div className="space-y-6">
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-accent)]">The Garden</h4>
                                    <ul className="space-y-4 text-sm font-light text-white/60">
                                        <li><Link href={`/store/${store?.store?.slug}`} className="hover:text-white transition-colors">Our Pieces</Link></li>
                                        <li><Link href={`/store/${store?.store?.slug}/about`} className="hover:text-white transition-colors">The Artisan</Link></li>
                                        <li><Link href={`/store/${store?.store?.slug}/contact`} className="hover:text-white transition-colors">Connect</Link></li>
                                    </ul>
                                </div>
                                <div className="flex flex-col justify-end">
                                    <div className="flex gap-6 mb-8">
                                        {store?.config?.social_links?.instagram && <a href={store.config.social_links.instagram} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform"><Instagram /></a>}
                                        {store?.config?.social_links?.facebook && <a href={store.config.social_links.facebook} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform"><Facebook /></a>}
                                    </div>
                                </div>
                            </div>
                            <div className="text-center text-[10px] font-medium tracking-[0.3em] text-white/30 border-t border-white/5 pt-12">
                                CURATED BY {store?.store?.name.toUpperCase()} • {new Date().getFullYear()}
                            </div>
                        </div>
                    </footer>
                );

            case 'deco':
            case 'modern':
                return (
                    <footer className="bg-black text-white pt-32 pb-16 border-t-[16px]" style={{ borderColor: primaryColor }}>
                        <div className="max-w-7xl mx-auto px-6 lg:px-10">
                            <div className="grid md:grid-cols-12 gap-16 mb-24">
                                <div className="md:col-span-4 space-y-12">
                                    <h2 className="text-5xl font-display font-black italic tracking-tighter leading-none border-l-4 pl-6 uppercase" style={{ borderColor: primaryColor }}>
                                        {store?.store?.name}
                                    </h2>
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/30">Headquarters</p>
                                        <p className="text-sm font-light leading-relaxed text-white/60 uppercase italic tracking-widest">
                                            Deco Plaza, Tower 4, Mumbai, MH
                                        </p>
                                    </div>
                                </div>
                                <div className="md:col-span-4 grid sm:grid-cols-2 gap-8">
                                    <div className="space-y-8">
                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.5em]" style={{ color: primaryColor }}>Navigation</h4>
                                        <ul className="space-y-4 text-[11px] font-black uppercase tracking-widest text-white/40">
                                            <li><Link href={`/store/${store?.store?.slug}`} className="hover:text-white transition-colors">The Vault</Link></li>
                                            <li><Link href={`/store/${store?.store?.slug}/about`} className="hover:text-white transition-colors">Atelier</Link></li>
                                            <li><Link href={`/store/${store?.store?.slug}/contact`} className="hover:text-white transition-colors">Registry</Link></li>
                                        </ul>
                                    </div>
                                    <div className="space-y-8">
                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.5em]" style={{ color: primaryColor }}>Social</h4>
                                        <ul className="space-y-4 text-[11px] font-black uppercase tracking-widest text-white/40">
                                            {store?.config?.social_links?.instagram && <li><a href={store.config.social_links.instagram} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a></li>}
                                            {store?.config?.social_links?.facebook && <li><a href={store.config.social_links.facebook} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Facebook</a></li>}
                                        </ul>
                                    </div>
                                </div>
                                <div className="md:col-span-4 bg-white/5 p-10 flex flex-col justify-center border border-white/10 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-white/20 group-hover:border-white transition-all" />
                                    <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] mb-4" style={{ color: primaryColor }}>The Registry</h4>
                                    <p className="text-xs font-light text-white/40 mb-6 uppercase tracking-widest leading-relaxed">Join our private collection registry for early access.</p>
                                    <div className="flex border-b border-white/20 pb-2">
                                        <input type="email" placeholder="EMAIL" className="bg-transparent text-xs w-full outline-none font-bold placeholder:text-white/20" />
                                        <button className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Entry</button>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-16">
                                <div className="text-[9px] font-bold uppercase tracking-[0.8em] text-white/20 italic">
                                    Established 19XX • Precision Engineered
                                </div>
                                <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">
                                    © {new Date().getFullYear()} {store?.store?.name} • All Rights Protected
                                </div>
                            </div>
                        </div>
                    </footer>
                );
            default:
                return null;
        }
    };

    return renderFooter();
};
