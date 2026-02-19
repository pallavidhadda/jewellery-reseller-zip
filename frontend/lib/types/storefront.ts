import { Product, Reseller } from './dashboard';

export interface StorefrontConfig {
    id: number;
    reseller_id: number;
    theme: 'heritage' | 'chic' | 'bloom' | 'deco';
    primary_color?: string;
    accent_color?: string;
    font_family?: string;
    hero_title?: string;
    hero_subtitle?: string;
    hero_image?: string;
    hero_cta_text?: string;
    logo_url?: string;
    social_links?: {
        instagram?: string;
        facebook?: string;
        twitter?: string;
        whatsapp?: string;
    };
    show_prices: boolean;
    show_stock_status: boolean;
    show_featured_products: boolean;
    show_categories: boolean;
}

export interface StorefrontData {
    store: Reseller;
    config: StorefrontConfig;
    product_count: number;
}
