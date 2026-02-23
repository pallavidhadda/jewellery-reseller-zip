import Link from 'next/link';
import Image from 'next/image';
import api from '@/lib/api';
import { Gem } from 'lucide-react';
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

export default function RoyalHeritageTemplate({
    store, products, categories, selectedCategory,
    onCategoryChange, onSearchChange, onAddToCart,
    cartItemCount, setCartOpen, primaryColor: propPrimaryColor, accentColor: propAccentColor
}: TemplateProps) {
    const primaryColor = propAccentColor || propPrimaryColor || store.store.accent_color || store.store.primary_color || '#722F37';
    const goldAccent = propAccentColor || store.store.accent_color || '#C0A062';

    return (
        <div className="bg-[#FFFDF9] font-body text-text-primary">

            {/* Hero */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={store.config?.hero_image ? api.getMediaUrl(store.config.hero_image) : 'https://images.unsplash.com/photo-1594913366159-1832ffefc2e1?w=1600'}
                        alt="Royal Heritage Collection"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative z-10 text-center text-white px-4 max-w-4xl">
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="h-px w-12" style={{ backgroundColor: goldAccent }} />
                        <span className="text-xs font-bold uppercase tracking-[0.4em]" style={{ color: goldAccent }}>Est. 1994</span>
                        <div className="h-px w-12" style={{ backgroundColor: goldAccent }} />
                    </div>
                    <h1 className="font-display text-5xl md:text-7xl font-semibold mb-8 tracking-tight italic drop-shadow-lg">
                        {store.config?.hero_title || 'Royal Heritage'}
                    </h1>
                    <p className="text-lg md:text-xl font-light mb-12 tracking-wide opacity-90 italic">
                        {store.config?.hero_subtitle || 'Discover the timeless elegance of hand-crafted Jaipur jewelry.'}
                    </p>
                    <button className="group relative px-10 py-4 border text-xs font-bold uppercase tracking-[0.3em] overflow-hidden transition-all hover:text-white" style={{ borderColor: goldAccent, color: goldAccent }}>
                        <div className="absolute inset-0 translate-y-full transition-transform group-hover:translate-y-0" style={{ backgroundColor: primaryColor }} />
                        <span className="relative z-10">{store.config?.hero_cta_text || 'Explore Collection'}</span>
                    </button>
                </div>
            </section>

            {/* Categories */}
            <div className="bg-white border-y sticky top-24 z-30 py-8" style={{ borderColor: `${goldAccent}1a` }}>
                <div className="max-w-7xl mx-auto px-4">
                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelect={onCategoryChange}
                        theme="heritage"
                        primaryColor={primaryColor}
                    />
                </div>
            </div>

            {/* Products */}
            <main className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            storeSlug={store.store.slug}
                            theme="heritage"
                            primaryColor={primaryColor}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>

                {products.length === 0 && (
                    <div className="text-center py-40 border-y border-dashed mt-12" style={{ borderColor: `${goldAccent}33` }}>
                        <p className="text-sm font-light italic opacity-40" style={{ color: primaryColor }}>No items match the selected archive...</p>
                    </div>
                )}
            </main>

            {/* Heritage Banner */}
            <section className="py-32 px-4 text-center bg-white border-t" style={{ borderColor: `${goldAccent}1a` }}>
                <div className="max-w-3xl mx-auto">
                    <Gem className="w-12 h-12 mx-auto mb-10 opacity-20" style={{ color: goldAccent }} />
                    <h2 className="font-display text-4xl mb-8 italic tracking-tight" style={{ color: primaryColor }}>The Soul of Jaipur</h2>
                    <p className="text-lg font-light leading-relaxed mb-12 italic opacity-60">
                        "{store?.store?.description || "Every piece is a testament to our generations of jewelry making. We preserve the echoes of India's royal past."}"
                    </p>
                    <div className="h-px w-24 mx-auto" style={{ backgroundColor: goldAccent }} />
                </div>
            </section>
        </div>
    );
}
