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
    onAddToCart?: (product: Product) => void;
}

export const ProductCard = ({ product, storeSlug, theme = 'heritage', primaryColor, onAddToCart }: ProductCardProps) => {
    const isChic = theme === 'chic';
    const isBloom = theme === 'bloom';
    const isDeco = theme === 'deco';

    return (
        <Link
            href={`/store/${storeSlug}/product/${product.slug}`}
            className="group block"
        >
            <div className={`relative aspect-[4/5] overflow-hidden mb-4 ${isChic ? 'bg-[var(--theme-primary)]/5' :
                isBloom ? 'rounded-[2rem] bg-[var(--theme-primary)]/10' :
                    isDeco ? 'bg-[var(--theme-primary)] border border-[var(--theme-accent)]/20' :
                        'rounded-2xl bg-[var(--theme-primary)]/5'
                }`}>
                <img
                    src={api.getMediaUrl(product.primary_image)}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/5 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4 lg:p-6 gap-2 lg:gap-3 pointer-events-none">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            if (onAddToCart) onAddToCart(product);
                        }}
                        className="w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center text-neutral-900 shadow-xl hover:bg-neutral-900 hover:text-white transition-all transform translate-y-0 lg:translate-y-4 group-hover:translate-y-0 duration-500 pointer-events-auto"
                    >
                        <ShoppingBag size={18} />
                    </button>
                    <button className="w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center text-neutral-900 shadow-xl hover:bg-neutral-900 hover:text-white transition-all transform translate-y-0 lg:translate-y-4 group-hover:translate-y-0 duration-500 lg:delay-75 pointer-events-none">
                        <Eye size={18} />
                    </button>
                </div>

                {/* Badges */}
                {product.is_featured && (
                    <div className="absolute top-4 left-4">
                        <span className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest ${isChic ? 'bg-[var(--theme-primary)] text-white' :
                            isBloom ? 'bg-[var(--theme-secondary)]/20 text-[var(--theme-primary)] rounded-full' :
                                isDeco ? 'bg-[var(--theme-accent)] text-[var(--theme-primary)]' :
                                    'bg-[var(--theme-accent)] text-white rounded-md'
                            }`}>
                            Featured
                        </span>
                    </div>
                )}
            </div>

            <div className="text-center space-y-1 px-2">
                <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isBloom ? 'text-[var(--theme-primary)]' :
                    isDeco ? 'text-[var(--theme-accent)]' :
                        'text-[var(--theme-text)]/50'
                    }`}>
                    {product.category}
                </p>
                <h3 className={`font-display text-sm font-medium tracking-tight group-hover:text-[var(--theme-accent)] transition-colors line-clamp-1 ${isDeco ? 'text-white' : 'text-[var(--theme-text)]'
                    }`}>
                    {product.name}
                </h3>
                <p className={`text-base font-bold ${isBloom ? 'text-[var(--theme-text)]' :
                    isDeco ? 'text-[var(--theme-accent)]/80' :
                        'text-[var(--theme-text)]'
                    }`}>
                    ₹{product.msrp?.toLocaleString() || product.base_price?.toLocaleString()}
                </p>
            </div>
        </Link>
    );
};
