'use client';

import { useStorefront } from '@/lib/contexts/StorefrontContext';
import { Mail, Phone, MapPin, Instagram, Facebook, Send } from 'lucide-react';

export const RoyalHeritageContact = () => {
    const { store } = useStorefront();

    return (
        <div className="bg-[#FDFBF7] py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="text-center mb-20">
                    <span className="text-[var(--theme-accent)] font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Get in Touch</span>
                    <h2 className="text-4xl font-display font-medium text-neutral-900">The Concierge Service</h2>
                    <div className="w-20 h-px bg-[var(--theme-accent)] mx-auto mt-6" />
                </div>

                <div className="grid lg:grid-cols-5 gap-16">
                    <div className="lg:col-span-2 space-y-12">
                        <div className="space-y-8">
                            <h3 className="text-2xl font-display font-medium text-neutral-900">Boutique HQ</h3>
                            <div className="space-y-6">
                                {store?.store?.address && (
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[var(--theme-primary)]/5 flex items-center justify-center shrink-0">
                                            <MapPin className="text-[var(--theme-accent)]" size={18} />
                                        </div>
                                        <p className="text-neutral-600 font-light leading-relaxed">{store.store.address}</p>
                                    </div>
                                )}
                                {store?.store?.phone && (
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[var(--theme-primary)]/5 flex items-center justify-center shrink-0">
                                            <Phone className="text-[var(--theme-accent)]" size={18} />
                                        </div>
                                        <p className="text-neutral-600 font-light leading-relaxed">{store.store.phone}</p>
                                    </div>
                                )}
                                {store?.store?.email && (
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[var(--theme-primary)]/5 flex items-center justify-center shrink-0">
                                            <Mail className="text-[var(--theme-accent)]" size={18} />
                                        </div>
                                        <p className="text-neutral-600 font-light leading-relaxed">{store.store.email}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {store?.config?.social_links && Object.values(store.config.social_links).some(link => link) && (
                            <div className="space-y-6">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--theme-accent)]">Connect With Us</h4>
                                <div className="flex gap-4">
                                    {store.config.social_links.instagram && <a href={store.config.social_links.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[var(--theme-accent)]/20 flex items-center justify-center text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white transition-all"><Instagram size={20} /></a>}
                                    {store.config.social_links.facebook && <a href={store.config.social_links.facebook} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[var(--theme-accent)]/20 flex items-center justify-center text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white transition-all"><Facebook size={20} /></a>}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-3">
                        <form className="bg-white p-10 rounded-3xl shadow-sm border border-neutral-100 space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest pl-1">Full Name</label>
                                    <input type="text" className="w-full px-5 py-3.5 bg-neutral-50 border border-transparent rounded-xl focus:bg-white focus:border-[var(--theme-accent)]/30 outline-none transition-all text-sm font-light" placeholder="E.g. Maharani Gayatri" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest pl-1">Email Address</label>
                                    <input type="email" className="w-full px-5 py-3.5 bg-neutral-50 border border-transparent rounded-xl focus:bg-white focus:border-[var(--theme-accent)]/30 outline-none transition-all text-sm font-light" placeholder="E.g. hi@jewelhaat.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest pl-1">Message</label>
                                <textarea className="w-full px-5 py-3.5 bg-neutral-50 border border-transparent rounded-xl focus:bg-white focus:border-[var(--theme-accent)]/30 outline-none transition-all text-sm font-light min-h-[150px]" placeholder="How can we assist you today?" />
                            </div>
                            <button className="w-full py-4 bg-[var(--theme-primary)] text-white rounded-xl text-xs font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-all shadow-lg active:scale-[0.98]">
                                Send Inquiry
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const MinimalistChicContact = () => {
    const { store } = useStorefront();

    return (
        <div className="bg-white py-32">
            <div className="max-w-4xl mx-auto px-6">
                <div className="mb-24">
                    <h2 className="text-5xl font-display font-medium text-black mb-6">Contact.</h2>
                    <p className="text-neutral-400 font-light text-lg">Have a question or a custom request? Reach out and we'll reply within 24 hours.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-24">
                    <div className="space-y-16">
                        {store?.store?.address && (
                            <div className="space-y-6">
                                <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-neutral-300">Office</h4>
                                <p className="text-black font-light leading-relaxed whitespace-pre-line">{store.store.address}</p>
                            </div>
                        )}
                        {store?.store?.email && (
                            <div className="space-y-6">
                                <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-neutral-300">Email</h4>
                                <p className="text-black font-light underline underline-offset-8">{store.store.email}</p>
                            </div>
                        )}
                        {store?.config?.social_links && Object.values(store.config.social_links).some(link => link) && (
                            <div className="space-y-6">
                                <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-neutral-300">Social</h4>
                                <div className="flex flex-col gap-3 text-black">
                                    {store.config.social_links.instagram && <a href={store.config.social_links.instagram} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">Instagram</a>}
                                    {store.config.social_links.facebook && <a href={store.config.social_links.facebook} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">Facebook</a>}
                                </div>
                            </div>
                        )}
                    </div>

                    <form className="space-y-8">
                        <input type="text" placeholder="Name" className="w-full bg-transparent border-b border-neutral-200 py-4 outline-none focus:border-black transition-all font-light text-sm" />
                        <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-neutral-200 py-4 outline-none focus:border-black transition-all font-light text-sm" />
                        <textarea placeholder="Message" className="w-full bg-transparent border-b border-neutral-200 py-4 outline-none focus:border-black transition-all font-light text-sm min-h-[120px]" />
                        <button className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-black group">
                            Submit <div className="w-12 h-px bg-black group-hover:w-20 transition-all" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const ArtisanBloomContact = () => {
    const { store } = useStorefront();

    return (
        <div className="bg-[var(--theme-primary)]/5 py-24">
            <div className="max-w-6xl mx-auto px-6">
                <div className="bg-white rounded-[3rem] p-12 lg:p-20 shadow-sm border border-[var(--theme-primary)]/20 grid lg:grid-cols-2 gap-20">
                    <div className="space-y-12">
                        <div>
                            <span className="text-[var(--theme-primary)] font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Let's Connect</span>
                            <h2 className="text-4xl font-display font-medium text-[var(--theme-primary)] leading-tight">We'd love to hear <br />your story.</h2>
                        </div>

                        <div className="space-y-6">
                            {store?.store?.phone && (
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)]/10 flex items-center justify-center text-[var(--theme-primary)] group-hover:scale-110 transition-all">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-[var(--theme-primary)]/50 uppercase tracking-widest mb-1">Call Us</p>
                                        <p className="text-neutral-900 font-medium">{store.store.phone}</p>
                                    </div>
                                </div>
                            )}
                            {store?.store?.email && (
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-2xl bg-[var(--theme-secondary)]/10 flex items-center justify-center text-[var(--theme-secondary)] group-hover:scale-110 transition-all">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-[var(--theme-secondary)]/50 uppercase tracking-widest mb-1">Email Us</p>
                                        <p className="text-neutral-900 font-medium">{store.store.email}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <form className="bg-[var(--theme-primary)]/5 p-8 rounded-[2rem] space-y-6">
                        <div className="space-y-4">
                            <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-white border border-transparent rounded-2xl focus:border-[var(--theme-primary)]/30 outline-none transition-all text-sm" />
                            <input type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-white border border-transparent rounded-2xl focus:border-[var(--theme-primary)]/30 outline-none transition-all text-sm" />
                            <textarea placeholder="Tell us more..." className="w-full px-6 py-4 bg-white border border-transparent rounded-2xl focus:border-[var(--theme-primary)]/30 outline-none transition-all text-sm min-h-[150px]" />
                        </div>
                        <button className="w-full py-4 bg-[var(--theme-primary)] text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:opacity-90 transition-all shadow-md">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const ModernDecoContact = () => {
    const { store } = useStorefront();

    return (
        <div className="bg-[#070B14] py-32 text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24 space-y-4">
                    <span className="text-[var(--theme-accent)] font-bold uppercase tracking-[0.5em] text-[10px] block">Communication</span>
                    <h2 className="text-5xl font-display font-medium text-white">Registry Inquiry</h2>
                </div>

                <div className="grid lg:grid-cols-12 gap-1 border border-white/5 bg-white/5 p-1">
                    <div className="lg:col-span-4 bg-[#0D1424] p-12 flex flex-col justify-between">
                        <div className="space-y-12">
                            {store?.store?.address && (
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-accent)]">Location</h4>
                                    <p className="text-white/60 font-light text-sm leading-relaxed whitespace-pre-line">{store.store.address}</p>
                                </div>
                            )}
                            {(store?.store?.email || store?.store?.phone) && (
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-accent)]">Digital</h4>
                                    <p className="text-white/60 font-light text-sm leading-relaxed">
                                        {store?.store?.email}<br />{store?.store?.phone}
                                    </p>
                                </div>
                            )}
                        </div>

                        {store?.config?.social_links && Object.values(store.config.social_links).some(link => link) && (
                            <div className="flex gap-4 pt-12 border-t border-white/5">
                                {store.config.social_links.instagram && <a href={store.config.social_links.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-[var(--theme-accent)] hover:text-navy-900 transition-all"><Instagram size={18} /></a>}
                                {store.config.social_links.facebook && <a href={store.config.social_links.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-[var(--theme-accent)] hover:text-navy-900 transition-all"><Facebook size={18} /></a>}
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-8 bg-[#0D1424] p-12 lg:p-20">
                        <form className="grid sm:grid-cols-2 gap-8">
                            <div className="space-y-1">
                                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/30">Registry Name</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 p-4 text-sm outline-none focus:border-[var(--theme-accent)] transition-all" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/30">Email Address</label>
                                <input type="email" className="w-full bg-white/5 border border-white/10 p-4 text-sm outline-none focus:border-[var(--theme-accent)] transition-all" />
                            </div>
                            <div className="sm:col-span-2 space-y-1">
                                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/30">Your Message</label>
                                <textarea className="w-full bg-white/5 border border-white/10 p-4 text-sm outline-none focus:border-[var(--theme-accent)] transition-all min-h-[150px]" />
                            </div>
                            <div className="sm:col-span-2 pt-4">
                                <button className="w-full py-5 bg-[var(--theme-accent)] text-navy-900 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-white transition-all">
                                    Finalize Inquiry
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
