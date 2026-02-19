'use client';

interface FooterProps {
    store: any;
    brandColor: string;
}

export function MinimalistChicFooter({ store, brandColor }: FooterProps) {
    return (
        <footer className="bg-neutral-50 px-8 lg:px-12 py-24 border-t border-neutral-100">
            <div className="max-w-[1800px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="md:col-span-1">
                        <span className="text-sm font-bold uppercase tracking-[0.3em] font-mono block mb-8" style={{ color: brandColor }}>{store.store.name}</span>
                        <p className="text-xs text-neutral-400 leading-relaxed font-light italic">
                            "{store.store.description || 'Purity in form, excellence in execution.'}"
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                        <span className="font-bold mb-4" style={{ color: brandColor }}>Contact</span>
                        {store.store.phone && <p>{store.store.phone}</p>}
                        {store.store.address && <p className="whitespace-pre-line">{store.store.address}</p>}
                    </div>

                    <div className="flex flex-col gap-4 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                        <span className="font-bold mb-4" style={{ color: brandColor }}>Follow</span>
                        {store.config?.social_links?.instagram && (
                            <a href={store.config.social_links.instagram} target="_blank" rel="noopener noreferrer" className="text-left hover:text-neutral-900 transition-colors uppercase">Instagram</a>
                        )}
                        {store.config?.social_links?.facebook && (
                            <a href={store.config.social_links.facebook} target="_blank" rel="noopener noreferrer" className="text-left hover:text-neutral-900 transition-colors uppercase">Facebook</a>
                        )}
                        {store.config?.social_links?.twitter && (
                            <a href={store.config.social_links.twitter} target="_blank" rel="noopener noreferrer" className="text-left hover:text-neutral-900 transition-colors uppercase font-sans">X</a>
                        )}
                        {store.config?.social_links?.whatsapp && (
                            <a href={`https://wa.me/${store.config.social_links.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-left hover:text-neutral-900 transition-colors uppercase">WhatsApp</a>
                        )}
                    </div>

                    <div className="flex flex-col gap-4 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                        <span className="font-bold mb-4" style={{ color: brandColor }}>Support</span>
                        {['Shipping', 'Taxes', 'Terms'].map(s => (
                            <button key={s} className="text-left hover:text-neutral-900 transition-colors uppercase">{s}</button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.3em] text-neutral-300">
                    <p>© {new Date().getFullYear()} {store.store.name.toUpperCase()}</p>
                    <p>Powered by JewelHaat System</p>
                </div>
            </div>
        </footer>
    );
}
