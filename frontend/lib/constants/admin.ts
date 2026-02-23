import {
    LayoutDashboard, Users, Package, CreditCard,
    Settings, Store, Gem
} from 'lucide-react';

export const adminNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin', active: false },
    { icon: Gem, label: 'Products', href: '/admin/products', active: false },
    { icon: Users, label: 'Resellers', href: '/admin/resellers', active: false },
    { icon: Store, label: 'Manufacturers', href: '/admin/manufacturers', active: false },
    { icon: Package, label: 'Orders', href: '/admin/orders', active: false },
    { icon: CreditCard, label: 'Payouts', href: '/admin/payouts', active: false },
    { icon: Settings, label: 'Settings', href: '/admin/settings', active: false },
];
