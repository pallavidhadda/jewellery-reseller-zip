'use client';

import { Instagram, Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
    store: any;
    primaryColor: string;
    accentColor: string;
}

export function ArtisanBloomFooter({ store, primaryColor, accentColor }: FooterProps) {
    return (
        <footer className="text-white pt-24 pb-12 px-6" style={{ backgroundColor: primaryColor }}>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="md:col-span-2">
                        <span className="font-display text-3xl font-medium block mb-8 leading-tight">{store.store.business_name || store.store.name}</span>
                        <p className="text-sm font-light text-white/60 leading-relaxed max-w-sm mb-10 italic">
                            "{store.store.description}"
                        </p>
                        <div className="flex gap-4">
                            {store.config?.social_links?.instagram && (
                                <a href={store.config.social_links.instagram} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-all" style={{ color: accentColor }}>
                                    <Instagram size={18} />
                                </a>
                            )}
                            {store.config?.social_links?.facebook && (
                                <a href={store.config.social_links.facebook} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-all" style={{ color: accentColor }}>
                                    <Facebook size={18} />
                                </a>
                            )}
                            {store.config?.social_links?.twitter && (
                                <a href={store.config.social_links.twitter} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-all" style={{ color: accentColor }} title="X">
                                    <span className="font-bold font-sans text-lg">𝕏</span>
                                </a>
                            )}
                            {store.config?.social_links?.whatsapp && (
                                <a href={`https://wa.me/${store.config.social_links.whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/20 transition-all" style={{ color: accentColor }}>
                                    <Phone size={18} />
                                </a>
                            )}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest mb-10" style={{ color: accentColor }}>Bespoke Inquiries</h4>
                        <ul className="space-y-4 text-sm font-light text-white/60">
                            {store.store.phone && (
                                <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-3">
                                    <Phone size={14} />
                                    {store.store.phone}
                                </li>
                            )}
                            {store.store.address && (
                                <li className="hover:text-white cursor-pointer transition-colors flex items-start gap-3">
                                    <MapPin size={14} className="mt-1" />
                                    <span className="whitespace-pre-line">{store.store.address}</span>
                                </li>
                            )}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest mb-10" style={{ color: accentColor }}>Artisan Services</h4>
                        <ul className="space-y-4 text-sm font-light text-white/60">
                            <li className="hover:text-white cursor-pointer transition-colors">Stone Sourcing</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Gift Presentation</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Jewelry Lifecycle</li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.3em] text-white/30">
                    <p>© {new Date().getFullYear()} {store.store.business_name || store.store.name}</p>
                    <div className="flex items-center gap-3">
                        <div className="h-px w-8 bg-white/10" />
                        <p>JewelHaat Boutique</p>
                        <div className="h-px w-8 bg-white/10" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
