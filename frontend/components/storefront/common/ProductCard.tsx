'use client';

import Link from 'next/link';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import type { Product } from '@/lib/types/dashboard';
import api from '@/lib/api';

interface ProductCardProps {
    product: Product;
    storeSlug: string;
    theme?: 'heritage' | 'chic' | 'bloom' | 'deco';
    primaryColor?: string;
}

export const ProductCard = ({ product, storeSlug, theme = 'heritage', primaryColor }: ProductCardProps) => {
    const isChic = theme === 'chic';
    const isBloom = theme === 'bloom';
    const isDeco = theme === 'deco';

    return (
        <Link
            href={`/store/${storeSlug}/product/${product.slug}`}
            className="group block"
        >
            <div className={`relative aspect-[4/5] overflow-hidden mb-4 ${isChic ? 'bg-[#F9F9F9]' :
                    isBloom ? 'rounded-[2rem] bg-emerald-50/30' :
                        isDeco ? 'bg-navy-900 border border-gold-500/20' :
                            'rounded-2xl bg-[#FDFBF7]'
                }`}>
                <img
                    src={api.getMediaUrl(product.primary_image)}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-6 gap-3">
                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-neutral-900 shadow-xl hover:bg-neutral-900 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500">
                        <ShoppingBag size={18} />
                    </button>
                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-neutral-900 shadow-xl hover:bg-neutral-900 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500 delay-75">
                        <Eye size={18} />
                    </button>
                </div>

                {/* Badges */}
                {product.is_featured && (
                    <div className="absolute top-4 left-4">
                        <span className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest ${isChic ? 'bg-black text-white' :
                                isBloom ? 'bg-rose-100 text-rose-600 rounded-full' :
                                    isDeco ? 'bg-gold-500 text-navy-900' :
                                        'bg-[#D4AF37] text-white rounded-md'
                            }`}>
                            Featured
                        </span>
                    </div>
                )}
            </div>

            <div className="text-center space-y-1 px-2">
                <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isBloom ? 'text-emerald-600' :
                        isDeco ? 'text-[#D4AF37]' :
                            'text-neutral-400'
                    }`}>
                    {product.category}
                </p>
                <h3 className={`font-display text-sm font-medium tracking-tight group-hover:text-amber-700 transition-colors line-clamp-1 ${isDeco ? 'text-white' : 'text-neutral-900'
                    }`}>
                    {product.name}
                </h3>
                <p className={`text-base font-bold ${isBloom ? 'text-neutral-900' :
                        isDeco ? 'text-[#D4AF37]/80' :
                            'text-neutral-900'
                    }`}>
                    ₹{product.msrp?.toLocaleString() || product.base_price?.toLocaleString()}
                </p>
            </div>
        </Link>
    );
};
