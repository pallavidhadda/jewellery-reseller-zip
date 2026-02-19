'use client';

import { useStorefront } from '@/lib/contexts/StorefrontContext';
import {
    RoyalHeritageContact,
    MinimalistChicContact,
    ArtisanBloomContact,
    ModernDecoContact
} from '@/components/storefront/templates/ContactVariants';

export default function ContactPage() {
    const { theme } = useStorefront();

    switch (theme.toLowerCase()) {
        case 'minimalist':
        case 'chic':
            return <MinimalistChicContact />;
        case 'artisan':
        case 'bloom':
            return <ArtisanBloomContact />;
        case 'deco':
        case 'modern':
            return <ModernDecoContact />;
        case 'heritage':
        case 'royal':
        default:
            return <RoyalHeritageContact />;
    }
}
