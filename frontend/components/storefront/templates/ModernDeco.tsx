import { Landmark } from 'lucide-react';
import api from '@/lib/api';
import { ProductCard } from '@/components/storefront/common/ProductCard';
import { CategoryFilter } from '@/components/storefront/common/CategoryFilter';

interface TemplateProps {
    store: any;
    products: any[];
    categories: string[];
    selectedCategory: string;
    onCategoryChange: (cat: string) => void;
    onSearchChange: (search: string) => void;
    onAddToCart: (product: any) => void;
    cartItemCount: number;
    setCartOpen: (open: boolean) => void;
    primaryColor?: string;
    accentColor?: string;
}

export default function ModernDecoTemplate({
    store, products, categories, selectedCategory,
    onCategoryChange, onSearchChange, onAddToCart,
    cartItemCount, setCartOpen, primaryColor: propPrimaryColor, accentColor: propAccentColor
}: TemplateProps) {
    // Main Brand Color derived from Dashboard Accent Color
    const primaryColor = propAccentColor || propPrimaryColor || store.store.accent_color || store.store.primary_color || '#D4AF37';

    return (
        <div className="bg-[#070B14] font-body text-[#DADADA]">
            {/* Deco Hero */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b-[8px]" style={{ borderColor: primaryColor }}>
                <div
                    className="absolute inset-0 bg-cover bg-fixed grayscale-[0.2]"
                    style={{ backgroundImage: `url(${store.config?.hero_image ? api.getMediaUrl(store.config.hero_image) : 'https://images.unsplash.com/photo-1594913785162-e678329b3595?w=1600'})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/40 to-[#070B14]" />
                <div className="absolute inset-0 opacity-[0.15]"
                    style={{ backgroundImage: `linear-gradient(45deg, ${primaryColor} 25%, transparent 25%), linear-gradient(-45deg, ${primaryColor} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${primaryColor} 75%), linear-gradient(-45deg, transparent 75%, ${primaryColor} 75%)`, backgroundSize: '60px 60px' }}
                />

                <div className="relative text-center max-w-5xl px-6">
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent" style={{ '--tw-gradient-to': primaryColor } as any} />
                        <Landmark size={24} style={{ color: primaryColor }} />
                        <div className="h-px flex-1 bg-gradient-to-l from-transparent" style={{ '--tw-gradient-to': primaryColor } as any} />
                    </div>

                    <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white uppercase italic leading-none mb-4 drop-shadow-[0_15px_15px_rgba(30,30,30,0.5)]">
                        {store.config?.hero_title || 'Modern Deco'}
                    </h1>
                    <p className="text-xl font-light uppercase tracking-[0.5em] mb-12" style={{ color: primaryColor }}>
                        {store.config?.hero_subtitle || 'The Bold Art of Precision'}
                    </p>

                    <div className="flex justify-center gap-0">
                        <button
                            className="px-12 py-5 text-[#070B14] text-xs font-black uppercase tracking-[0.3em] hover:bg-white transition-all shadow-[10px_10px_0px_rgba(255,255,255,0.1)] active:scale-95"
                            style={{ backgroundColor: primaryColor }}
                        >
                            {store.config?.hero_cta_text || 'See The Vault'}
                        </button>
                    </div>
                </div>
            </section>

            {/* Deco Navigation */}
            <div className="sticky top-24 z-30 bg-[#070B14] border-b py-8" style={{ borderColor: `${primaryColor}1a` }}>
                <div className="max-w-7xl mx-auto px-6">
                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelect={onCategoryChange}
                        theme="deco"
                        primaryColor={primaryColor}
                    />
                </div>
            </div>

            {/* Product Display (Geometric Grid) */}
            <main className="max-w-7xl mx-auto px-6 py-32 relative">
                <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none"
                    style={{ backgroundImage: `radial-gradient(${primaryColor} 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }}
                />

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-16">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            storeSlug={store.store.slug}
                            theme="deco"
                            primaryColor={primaryColor}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>

                {products.length === 0 && (
                    <div className="text-center py-48 border" style={{ borderColor: `${primaryColor}1a` }}>
                        <p className="text-xs font-black uppercase tracking-[0.5em]" style={{ color: `${primaryColor}4d` }}>Inventory Sync Required</p>
                    </div>
                )}
            </main>
        </div>
    );
}
