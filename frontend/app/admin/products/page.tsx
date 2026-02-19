'use client';

import { adminNavItems } from '@/lib/constants/admin';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import ProductManagement from '@/components/admin/ProductManagement';

export default function AdminProductsPage() {
    const navItems = adminNavItems.map(item => ({
        ...item,
        active: item.href === '/admin/products'
    }));

    return (
        <DashboardLayout
            currentPage="products"
            role="Registry"
            navItems={navItems}
            title="Product Registry"
        >
            <div className="p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">
                <ProductManagement />
            </div>
        </DashboardLayout>
    );
}
