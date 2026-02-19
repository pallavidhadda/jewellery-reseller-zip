'use client';

import { Instagram, Facebook, Twitter, Send } from 'lucide-react';

interface FooterProps {
    store: any;
    primaryColor: string;
}

export function ModernDecoFooter({ store, primaryColor }: FooterProps) {
    return (
        <footer className="bg-[#0A0F1B] pt-32 pb-16 px-6 border-t-[8px]" style={{ borderColor: primaryColor }}>
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-24 mb-32">
                <div className="md:col-span-2">
                    <div className="border-[3px] px-6 py-2 inline-block mb-12" style={{ borderColor: primaryColor }}>
                        <span className="font-display text-4xl font-bold tracking-tighter text-white uppercase italic">{store.store.business_name || store.store.name}</span>
                    </div>
                    <p className="text-sm font-light leading-relaxed max-w-md italic mb-12 uppercase tracking-widest px-4 border-l-2" style={{ color: `${primaryColor}99`, borderColor: `${primaryColor}4d` }}>
                        {store.store.description}
                    </p>
                    <div className="flex gap-8">
                        {store.config?.social_links?.instagram && (
                            <a href={store.config.social_links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:scale-125" style={{ color: `${primaryColor}66` }}>
                                <Instagram size={22} strokeWidth={1.5} />
                            </a>
                        )}
                        {store.config?.social_links?.facebook && (
                            <a href={store.config.social_links.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:scale-125" style={{ color: `${primaryColor}66` }}>
                                <Facebook size={22} strokeWidth={1.5} />
                            </a>
                        )}
                        {store.config?.social_links?.twitter && (
                            <a href={store.config.social_links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:scale-125" style={{ color: `${primaryColor}66` }} title="X">
                                <span className="font-bold font-sans text-xl">𝕏</span>
                            </a>
                        )}
                        {store.config?.social_links?.whatsapp && (
                            <a href={`https://wa.me/${store.config.social_links.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:scale-125" style={{ color: `${primaryColor}66` }}>
                                <Send size={22} strokeWidth={1.5} />
                            </a>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-10">
                    <h4 className="text-white text-[11px] font-black uppercase tracking-[0.4em]">Operations</h4>
                    <ul className="space-y-6 text-sm font-light" style={{ color: `${primaryColor}99` }}>
                        <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest">Authentication</li>
                        <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest">Global Logistics</li>
                        <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest">Contact Head Office</li>
                    </ul>
                </div>

                <div className="flex flex-col gap-10" style={{ color: primaryColor }}>
                    <h4 className="text-white text-[11px] font-black uppercase tracking-[0.4em]">Inquiries</h4>
                    <div className="space-y-4">
                        {store.store.phone && <p className="text-lg font-display tracking-tight text-white italic">{store.store.phone}</p>}
                        {store.store.address && <p className="text-sm font-light opacity-60 whitespace-pre-line">{store.store.address}</p>}
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.5em]" style={{ color: `${primaryColor}33` }}>
                <p>© EST. 2024 {store.store.name.toUpperCase()} ARCHIVE</p>
                <p>SYSTEM BY JEWELHAAT</p>
            </div>
        </footer>
    );
}
