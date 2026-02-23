'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useCartStore } from '@/lib/store';
import { useStorefront } from '@/lib/contexts/StorefrontContext';

// Templates
import RoyalHeritageTemplate from '@/components/storefront/templates/RoyalHeritage';
import MinimalistChicTemplate from '@/components/storefront/templates/MinimalistChic';
import ArtisanBloomTemplate from '@/components/storefront/templates/ArtisanBloom';
import ModernDecoTemplate from '@/components/storefront/templates/ModernDeco';

export default function StorefrontPage() {
    const { store, theme, primaryColor, accentColor } = useStorefront();
    const { addItem, itemCount } = useCartStore();

    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState('');
    const [cartOpen, setCartOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    useEffect(() => {
        if (store?.store?.slug) {
            loadCategories();
            loadProducts();
        }
    }, [store, selectedCategory, searchQuery]);

    const loadCategories = async () => {
        try {
            if (store?.store?.slug) {
                const cats = await api.getStorefrontCategories(store.store.slug);
                setCategories(cats);
            }
        } catch (err) {
            console.error('Failed to load categories:', err);
        }
    };

    const loadProducts = async () => {
        if (!store?.store?.slug) return;
        try {
            const params: any = {};
            if (selectedCategory) params.category = selectedCategory;
            if (searchQuery) params.search = searchQuery;

            const response: any = await api.getStorefrontProducts(store.store.slug, params);
            setProducts(response.products || []);
        } catch (err) {
            console.error('Failed to load products:', err);
            setProducts([]);
        }
    };

    const handleAddToCart = (product: any) => {
        addItem({
            product_id: product.id,
            reseller_product_id: product.reseller_product_id,
            name: product.name,
            price: product.price,
            image: product.primary_image
        });
        setCartOpen(true);
        setToastMessage(`${product.name} added to cart`);
        setTimeout(() => setToastMessage(null), 3000);
    };

    const renderTemplate = () => {
        const props = {
            store,
            products,
            categories,
            selectedCategory,
            onCategoryChange: (cat: string) => setSelectedCategory(cat),
            onSearchChange: (search: string) => setSearchQuery(search),
            onAddToCart: handleAddToCart,
            cartItemCount: itemCount(),
            setCartOpen,
            primaryColor,
            accentColor
        };

        switch (theme.toLowerCase()) {
            case 'minimalist':
            case 'chic':
                return <MinimalistChicTemplate {...props} />;
            case 'artisan':
            case 'bloom':
                return <ArtisanBloomTemplate {...props} />;
            case 'deco':
            case 'modern':
                return <ModernDecoTemplate {...props} />;
            case 'heritage':
            case 'royal':
            default:
                return <RoyalHeritageTemplate {...props} />;
        }
    };

    return (
        <>
            {renderTemplate()}

            {/* Added to Cart Toast */}
            <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[150] transition-all duration-300 ${toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'}`}>
                <div className="bg-neutral-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-medium tracking-wide">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    {toastMessage}
                </div>
            </div>
        </>
    );
}
