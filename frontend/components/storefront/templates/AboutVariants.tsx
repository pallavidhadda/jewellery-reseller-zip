'use client';

import { useStorefront } from '@/lib/contexts/StorefrontContext';
import { Package, Shield, Truck, Award } from 'lucide-react';

export const RoyalHeritageAbout = () => {
    const { store, primaryColor, accentColor } = useStorefront();

    return (
        <div className="bg-[#FDFBF7] py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
                    <div className="relative">
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 border-8 border-white">
                            <img
                                src="https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?w=800"
                                alt="Heritage jewelry"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[var(--theme-primary)]/5 rounded-3xl -z-0 opacity-50"
                            style={{ backgroundImage: 'url("/lib/patterns/mandala-1.svg")', backgroundSize: '200px' }} />
                    </div>

                    <div className="space-y-8">
                        <div>
                            <span className="text-[var(--theme-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Legacy</span>
                            <h2 className="text-4xl lg:text-5xl font-display font-medium text-neutral-900 leading-[1.1]">The Soul of {store?.store?.business_name}</h2>
                        </div>

                        <p className="text-neutral-600 font-light leading-relaxed text-lg">
                            {store?.store?.description || "Crafted with passion and inspired by the royal heritage of Jaipur, our collection brings together centuries of artistry and modern elegance."}
                        </p>

                        <div className="grid sm:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <div className="w-12 h-12 rounded-xl bg-[var(--theme-primary)]/5 flex items-center justify-center">
                                    <Award className="text-[var(--theme-accent)]" size={24} />
                                </div>
                                <h4 className="font-display text-lg font-medium text-neutral-900">Authentic Artistry</h4>
                                <p className="text-sm text-neutral-500 font-light leading-relaxed">Every piece is verified by master craftsmen to ensure purity and heritage value.</p>
                            </div>
                            <div className="space-y-3">
                                <div className="w-12 h-12 rounded-xl bg-[var(--theme-primary)]/5 flex items-center justify-center">
                                    <Shield className="text-[var(--theme-accent)]" size={24} />
                                </div>
                                <h4 className="font-display text-lg font-medium text-neutral-900">Legacy Trusted</h4>
                                <p className="text-sm text-neutral-500 font-light leading-relaxed">A bond of trust spanning generations of jewelry enthusiasts worldwide.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h3 className="text-2xl font-display font-medium text-neutral-900">Our Committment</h3>
                    <div className="w-20 h-px bg-[var(--theme-accent)] mx-auto mb-6" />
                    <p className="text-neutral-500 font-light leading-relaxed">
                        We don't just sell jewelry; we preserve stories. Each gemstone is handpicked for its fire, and each setting is designed to be an heirloom for your lineage.
                    </p>
                </div>
            </div>
        </div>
    );
};

export const MinimalistChicAbout = () => {
    const { store } = useStorefront();

    return (
        <div className="bg-white py-32">
            <div className="max-w-6xl mx-auto px-6">
                <div className="max-w-3xl mb-32">
                    <span className="text-black font-bold uppercase tracking-[0.4em] text-[9px] mb-6 block">The Identity</span>
                    <h1 className="text-5xl font-display font-medium leading-[1.1] text-black mb-12">
                        Defined by simplicity. <br />
                        Driven by excellence.
                    </h1>
                    <p className="text-neutral-500 font-light text-xl leading-relaxed">
                        {store?.store?.business_name} stands at the intersection of modern aesthetics and timeless value. We believe that true luxury lies in the details that often go unnoticed.
                    </p>
                </div>

                <div className="aspect-[21/9] rounded-none overflow-hidden mb-32 grayscale hover:grayscale-0 transition-all duration-1000">
                    <img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1200" alt="Minimalist Jewelry" className="w-full h-full object-cover" />
                </div>

                <div className="grid md:grid-cols-3 gap-16">
                    {[
                        { title: "Sourcing", desc: "Ethically sourced materials that respect both people and the planet." },
                        { title: "Design", desc: "Clean lines and monochromatic palettes for the modern individual." },
                        { title: "Value", desc: "Transparent pricing without the traditional retail markup." }
                    ].map((item, i) => (
                        <div key={i} className="space-y-4">
                            <h4 className="font-display text-lg font-medium text-black border-b border-neutral-100 pb-4">{item.title}</h4>
                            <p className="text-sm text-neutral-400 font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const ArtisanBloomAbout = () => {
    const { store } = useStorefront();

    return (
        <div className="bg-[var(--theme-primary)]/5 py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="bg-white rounded-[3rem] p-12 lg:p-24 shadow-sm border border-[var(--theme-primary)]/20 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--theme-secondary)]/10 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />

                    <div className="relative z-10">
                        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
                            <span className="text-[var(--theme-primary)] font-bold uppercase tracking-[0.2em] text-[10px] mb-4">Crafted by Hand</span>
                            <h2 className="text-4xl lg:text-5xl font-display font-medium text-neutral-900 mb-8">Nurturing Art, <br />Celebrating Nature.</h2>
                            <p className="text-[var(--theme-primary)]/80 font-medium leading-relaxed italic">
                                "{store?.store?.description || "Beautiful jewelry inspired by the gardens of India, where every petal and drop is captured in gold."}"
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden mt-12 shadow-lg">
                                    <img src="https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400" className="w-full h-full object-cover" />
                                </div>
                                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-lg">
                                    <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="space-y-8">
                                <h3 className="text-2xl font-display font-medium text-[var(--theme-primary)]">Botanical Inspiration</h3>
                                <p className="text-[var(--theme-primary)]/80 font-light leading-relaxed">
                                    At {store?.store?.business_name}, we find beauty in the imperfect and the organic. Our artisans use traditional techniques to create pieces that feel as if they were plucked from a bloom.
                                </p>
                                <div className="flex gap-4">
                                    <div className="w-1 h-20 bg-[var(--theme-primary)]/20 rounded-full" />
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-[var(--theme-secondary)]" />
                                            <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">Organic Materials</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)]" />
                                            <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">Hand-set Gemstones</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const ModernDecoAbout = () => {
    const { store } = useStorefront();

    return (
        <div className="bg-[#070B14] py-32 text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-12 gap-12 mb-32 items-end">
                    <div className="lg:col-span-8">
                        <span className="text-[var(--theme-accent)] font-bold uppercase tracking-[0.5em] text-[10px] mb-6 block">The New Era</span>
                        <h2 className="text-5xl lg:text-7xl font-display font-medium leading-[0.9] text-white">
                            Geometric Precision. <br />
                            Eternal Glamour.
                        </h2>
                    </div>
                    <div className="lg:col-span-4 border-l border-white/10 pl-8">
                        <p className="text-white/50 font-light leading-relaxed text-sm">
                            {store?.store?.business_name} redefines the Gatsby-era sophistication for the 21st century. Bold shapes meet delicate craftsmanship to create jewelry that commands attention.
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-1 bg-[#0D1424] border border-white/5 p-1">
                    <div className="aspect-square">
                        <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-center p-12 lg:p-20 space-y-12">
                        <div className="space-y-6">
                            <h3 className="text-3xl font-display font-medium text-white">The Deco Philosophy</h3>
                            <p className="text-white/40 font-light leading-relaxed">
                                We believe jewelry is architectural. It should provide structure to your style while adding a layer of brilliance that is unmistakable.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <p className="text-2xl font-display text-[var(--theme-accent)] mb-2">01</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Symmetry</p>
                            </div>
                            <div>
                                <p className="text-2xl font-display text-[var(--theme-accent)] mb-2">02</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Radiance</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
