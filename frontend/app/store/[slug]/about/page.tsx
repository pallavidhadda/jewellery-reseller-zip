'use client';

import { useStorefront } from '@/lib/contexts/StorefrontContext';
import {
    RoyalHeritageAbout,
    MinimalistChicAbout,
    ArtisanBloomAbout,
    ModernDecoAbout
} from '@/components/storefront/templates/AboutVariants';

export default function AboutPage() {
    const { theme } = useStorefront();

    switch (theme.toLowerCase()) {
        case 'minimalist':
        case 'chic':
            return <MinimalistChicAbout />;
        case 'artisan':
        case 'bloom':
            return <ArtisanBloomAbout />;
        case 'deco':
        case 'modern':
            return <ModernDecoAbout />;
        case 'heritage':
        case 'royal':
        default:
            return <RoyalHeritageAbout />;
    }
}
