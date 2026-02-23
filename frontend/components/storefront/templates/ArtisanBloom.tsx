import { Sparkles, Star, Leaf } from 'lucide-react';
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

export default function ArtisanBloomTemplate({
    store, products, categories, selectedCategory,
    onCategoryChange, onSearchChange, onAddToCart,
    cartItemCount, setCartOpen, primaryColor: propPrimaryColor, accentColor: propAccentColor
}: TemplateProps) {
    // Unified Accent Color from Dashboard
    const accentColor = propAccentColor || store.store.accent_color || '#D4AF37';
    // Main theme color (Green for Bloom)
    const primaryColor = propAccentColor || propPrimaryColor || store.store.accent_color || store.store.primary_color || '#1E3A34';

    return (
        <div className="bg-[#FDFCFB] font-body text-[#2D3A3A]">
            {/* Hero Section */}
            <section className="relative py-24 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-[#F4F1ED]" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-5 rounded-full -mr-48 -mt-48 blur-3xl" style={{ backgroundColor: primaryColor }} />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full -ml-32 -mb-32 blur-3xl" style={{ backgroundColor: `${accentColor}1a` }} />

                <div className="max-w-7xl mx-auto relative flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 mb-6" style={{ color: accentColor }}>
                            <Sparkles size={16} />
                            <span className="text-xs uppercase tracking-[0.3em] font-bold">New Bloom 2024</span>
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-display font-medium mb-8 leading-[1.1]" style={{ color: primaryColor }}>
                            {store.config?.hero_title || 'Where Fine Art Meets the Garden’s Whisper'}
                        </h1>
                        <p className="text-lg font-light text-[#2D3A3A]/70 mb-10 max-w-lg leading-relaxed">
                            {store.config?.hero_subtitle || 'Discover our curated selection of rose gold and emerald pieces, hand-crafted with botanical precision.'}
                        </p>
                        <button
                            className="px-10 py-5 text-white text-[11px] uppercase tracking-[0.2em] font-bold hover:shadow-lg transition-all active:scale-95"
                            style={{ backgroundColor: primaryColor }}
                        >
                            {store.config?.hero_cta_text || 'Curate Your Collection'}
                        </button>
                    </div>

                    <div className="flex-1 relative">
                        <div className="aspect-[4/5] relative rounded-[3rem] overflow-hidden shadow-2xl">
                            <img
                                src={store.config?.hero_image ? api.getMediaUrl(store.config.hero_image) : 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800'}
                                alt="Artisan Jewelry"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-[2.5rem] p-6 shadow-xl flex flex-col items-center justify-center text-center">
                            <Star className="mb-1" size={16} fill="currentColor" style={{ color: accentColor }} />
                            <span className="text-[10px] uppercase font-bold tracking-widest" style={{ color: primaryColor }}>Boutique Exclusive</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bloom Category Selection */}
            <div className="py-16 text-center border-y border-[var(--theme-primary)]/20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelect={onCategoryChange}
                        theme="bloom"
                        primaryColor={primaryColor}
                    />
                </div>
            </div>

            {/* Product Petals (Grid) */}
            <main className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            storeSlug={store.store.slug}
                            theme="bloom"
                            primaryColor={primaryColor}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>

                {products.length === 0 && (
                    <div className="text-center py-40 bg-opacity-20 rounded-[3rem]" style={{ backgroundColor: `${primaryColor}05` }}>
                        <Leaf className="w-12 h-12 mx-auto mb-6 opacity-20" style={{ color: primaryColor }} />
                        <p className="text-sm font-light italic opacity-40" style={{ color: primaryColor }}>Currently tending to this selection...</p>
                    </div>
                )}
            </main>
        </div>
    );
}
