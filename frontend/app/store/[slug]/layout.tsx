'use client';

import { useState, useEffect, ReactNode } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { useCartStore } from '@/lib/store';
import CartSidebar from '@/components/storefront/CartSidebar';

// Import Theme Components
import { RoyalHeritageHeader } from '@/components/storefront/templates/RoyalHeritageHeader';
import { MinimalistChicHeader } from '@/components/storefront/templates/MinimalistChicHeader';
import { ArtisanBloomHeader } from '@/components/storefront/templates/ArtisanBloomHeader';
import { ModernDecoHeader } from '@/components/storefront/templates/ModernDecoHeader';
import { StoreFooter } from '@/components/storefront/common/StoreFooter';
import { StorefrontProvider } from '@/lib/contexts/StorefrontContext';

export default function StorefrontLayout({ children }: { children: ReactNode }) {
    const params = useParams();
    const slug = params.slug as string;
    const { itemCount } = useCartStore();

    const [store, setStore] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [cartOpen, setCartOpen] = useState(false);

    useEffect(() => {
        loadStore();
    }, [slug]);

    const loadStore = async () => {
        try {
            const data = await api.getStorefront(slug);
            setStore(data);
        } catch (err) {
            console.error('Failed to load store:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFCFB]">
                <div className="w-12 h-12 rounded-full border-[3px] border-jaipur-gold/20 border-t-jaipur-gold animate-spin mb-4" />
                <p className="font-display text-jaipur-burgundy/40 text-[10px] uppercase tracking-widest font-bold">Synchronizing Boutique</p>
            </div>
        );
    }

    if (!store) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-display mb-4">Boutique Not Found</h1>
                    <p className="text-text-secondary">The store you are looking for does not exist.</p>
                </div>
            </div>
        );
    }

    const theme = store?.config?.theme || 'heritage';
    const primaryColor = store?.store?.accent_color || store?.store?.primary_color || '#722F37';
    const goldAccent = store?.store?.accent_color || '#C0A062';

    const renderHeader = () => {
        const props = {
            store,
            cartItemCount: itemCount(),
            setCartOpen
        };

        switch (theme.toLowerCase()) {
            case 'minimalist':
            case 'chic':
                return <MinimalistChicHeader {...props} brandColor={primaryColor} />;
            case 'artisan':
            case 'bloom':
                return <ArtisanBloomHeader {...props} primaryColor={primaryColor} accentColor={goldAccent} />;
            case 'deco':
            case 'modern':
                return <ModernDecoHeader {...props} primaryColor={primaryColor} />;
            case 'heritage':
            case 'royal':
            default:
                return <RoyalHeritageHeader {...props} primaryColor={primaryColor} goldAccent={goldAccent} />;
        }
    };

    return (
        <StorefrontProvider value={{ store, primaryColor, accentColor: goldAccent, theme }}>
            <div
                className="min-h-screen flex flex-col"
                style={{
                    '--theme-primary': primaryColor,
                    '--theme-secondary': goldAccent,
                    '--theme-accent': goldAccent,
                    '--theme-text': primaryColor
                } as React.CSSProperties}
            >
                {renderHeader()}

                <main className="flex-grow">
                    {children}
                </main>

                <StoreFooter />

                <CartSidebar
                    open={cartOpen}
                    onClose={() => setCartOpen(false)}
                    slug={slug}
                    primaryColor={primaryColor}
                    theme={theme}
                />
            </div>
        </StorefrontProvider>
    );
}
