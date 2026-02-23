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

export default function MinimalistChicTemplate({
    store, products, categories, selectedCategory,
    onCategoryChange, onSearchChange, onAddToCart,
    cartItemCount, setCartOpen, primaryColor: propPrimaryColor, accentColor: propAccentColor
}: TemplateProps) {
    // Main Brand Color from Dashboard Accent Color
    const brandColor = propAccentColor || propPrimaryColor || store.store.accent_color || store.store.primary_color || '#171717';

    return (
        <div className="bg-white font-sans text-neutral-900 selection:bg-neutral-100 selection:text-neutral-900">
            {/* Static Hero */}
            <section className="pt-20">
                <div className="grid lg:grid-cols-2 h-[80vh]">
                    <div className="bg-[#F9F9F8] flex flex-col justify-center items-start px-12 lg:px-24">
                        <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 mb-6">{store.config?.hero_subtitle || 'Spring Collection 2024'}</span>
                        <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-8 leading-[1.1] max-w-md">
                            {store.config?.hero_title || 'Refined aesthetics for the modern soul.'}
                        </h1>
                        <button
                            className="px-10 py-4 text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors hover:opacity-90"
                            style={{ backgroundColor: brandColor }}
                        >
                            {store.config?.hero_cta_text || 'View Selection'}
                        </button>
                    </div>
                    <div className="hidden lg:block relative overflow-hidden">
                        <img
                            src={store.config?.hero_image ? api.getMediaUrl(store.config.hero_image) : 'https://images.unsplash.com/photo-1573408302354-010549b15265?w=1000'}
                            className="w-full h-full object-cover grayscale-[0.2]"
                            alt="Luxury Jewelry"
                        />
                    </div>
                </div>
            </section>

            {/* Sub-nav Category Filter */}
            <div className="sticky top-20 z-40 bg-white/90 backdrop-blur-md border-y border-neutral-100 py-8">
                <div className="max-w-7xl mx-auto px-8">
                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelect={onCategoryChange}
                        theme="chic"
                        primaryColor={brandColor}
                    />
                </div>
            </div>

            {/* Product Display */}
            <main className="max-w-7xl mx-auto px-8 lg:px-12 py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            storeSlug={store.store.slug}
                            theme="chic"
                            primaryColor={brandColor}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>

                {products.length === 0 && (
                    <div className="text-center py-40">
                        <p className="text-neutral-300 text-[11px] uppercase tracking-[0.4em]">Selection is currently empty</p>
                    </div>
                )}
            </main>
        </div>
    );
}
