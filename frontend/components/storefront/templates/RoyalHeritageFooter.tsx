'use client';

import { Instagram, Facebook, Twitter, Phone, Mail, Star, MapPin } from 'lucide-react';

interface FooterProps {
    store: any;
    primaryColor: string;
    goldAccent: string;
}

export function RoyalHeritageFooter({ store, goldAccent }: FooterProps) {
    return (
        <footer className="bg-[#1A1110] text-[#D4CFC7] pt-24 pb-12 px-8">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
                <div className="md:col-span-2">
                    <div className="mb-8">
                        <span className="font-display text-3xl font-semibold tracking-tight text-white">{store.store.business_name || store.store.name}</span>
                        <span className="block text-[8px] uppercase tracking-[0.4em] font-bold mt-1" style={{ color: goldAccent }}>Heritage Collection</span>
                    </div>
                    <p className="text-sm font-light leading-relaxed max-w-md mb-8">
                        {store.store.description}
                    </p>
                    <div className="flex gap-4">
                        {store.config?.social_links?.instagram && (
                            <a href={store.config.social_links.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                <Instagram size={16} />
                            </a>
                        )}
                        {store.config?.social_links?.facebook && (
                            <a href={store.config.social_links.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                <Facebook size={16} />
                            </a>
                        )}
                        {store.config?.social_links?.twitter && (
                            <a href={store.config.social_links.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all" title="X">
                                {/* Use a custom X or text if Icon not preferred, but using Lucide X (Close) looks like X logo enough for now or just the letter X */}
                                <span className="font-bold font-sans text-lg">𝕏</span>
                            </a>
                        )}
                        {store.config?.social_links?.whatsapp && (
                            <a href={`https://wa.me/${store.config.social_links.whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                <Phone size={16} />
                            </a>
                        )}
                    </div>
                </div>

                <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Concierge</h4>
                    <ul className="space-y-4 text-sm font-light">
                        <li className="cursor-pointer transition-colors hover:opacity-80" style={{ color: goldAccent }}>Private Viewing</li>
                        <li className="cursor-pointer transition-colors hover:opacity-80" style={{ color: goldAccent }}>Heritage Care</li>
                        <li className="cursor-pointer transition-colors hover:opacity-80" style={{ color: goldAccent }}>Shipping & Returns</li>
                        <li className="cursor-pointer transition-colors hover:opacity-80" style={{ color: goldAccent }}>Bespoke Requests</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Reach Us</h4>
                    <ul className="space-y-4 text-sm font-light">
                        {store.store.phone && (
                            <li className="flex items-center gap-3">
                                <Phone size={14} style={{ color: goldAccent }} />
                                {store.store.phone}
                            </li>
                        )}
                        {store.store.address && (
                            <li className="flex items-start gap-3">
                                <MapPin size={14} style={{ color: goldAccent }} className="mt-1" />
                                <span className="whitespace-pre-line">{store.store.address}</span>
                            </li>
                        )}
                    </ul>
                </div>
            </div>

            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">© {new Date().getFullYear()} {store.store.name}. All Rights Reserved.</p>
                <div className="flex items-center gap-2">
                    <Star size={12} style={{ color: goldAccent }} />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Curated by JewelHaat Registry</span>
                </div>
            </div>
        </footer>
    );
}
