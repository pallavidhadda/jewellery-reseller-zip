// Dashboard TypeScript Interfaces
export interface User {
    id: number;
    email: string;
    role: string;
    is_verified: boolean;
}

export interface Reseller {
    id: number;
    business_name: string;
    slug: string;
    description?: string;
    logo_url?: string;
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    subdomain?: string;
    phone?: string;
    address?: string;
    is_published: boolean;
    is_onboarded: boolean;
    is_approved: boolean;
}

export interface DashboardStats {
    total_products: number;
    total_orders: number;
    total_revenue: number;
    total_commission: number;
    pending_payout: number;
    orders_this_month: number;
    revenue_this_month: number;
    commission_this_month: number;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    short_description: string;
    base_price: number;
    msrp: number;
    category: string;
    material: string;
    primary_image: string;
    stock_quantity: number;
    is_featured: boolean;
    source?: 'manufacturer' | 'reseller_upload';
    reseller_id?: number;
    approval_status?: 'pending' | 'approved' | 'rejected';
    ai_metadata?: any;
}

export interface MyProduct {
    id: number;
    product_id: number;
    retail_price: number;
    margin: number;
    margin_percent: number;
    is_active: boolean;
    is_featured: boolean;
    product: Product;
}

export interface Order {
    id: number;
    order_number: string;
    customer_name: string;
    customer_email: string;
    total_amount: number;
    reseller_commission: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
    created_at: string;
    items: OrderItem[];
}

export interface OrderItem {
    id: number;
    product_name: string;
    quantity: number;
    unit_price: number;
    subtotal: number;
}

export interface Payout {
    id: number;
    amount: number;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    period_start: string;
    period_end: string;
    orders_count: number;
    created_at: string;
    paid_at?: string;
    requested_at?: string;
    payment_method?: string;
}

export interface NavItem {
    href: string;
    label: string;
    icon: any;
    active: boolean;
}
