'use client';

import { useState, ReactNode } from 'react';
import Link from 'next/link';
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    CreditCard,
    Settings,
    LogOut,
    Menu,
    X,
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { SupportCard } from './SupportCard';
import type { NavItem } from '@/lib/types/dashboard';

interface DashboardLayoutProps {
    children: ReactNode;
    currentPage: string;
    title?: string;
    navItems?: NavItem[];
    role?: string;
}

/**
 * Dashboard Layout Component
 * Provides consistent sidebar navigation and layout for all dashboard pages
 */
export function DashboardLayout({
    children,
    currentPage,
    title,
    navItems: customNavItems,
    role = 'Reseller'
}: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
    };

    const defaultResellerItems: NavItem[] = [
        {
            icon: LayoutDashboard,
            label: 'Overview',
            href: '/dashboard',
            active: currentPage === 'overview',
        },
        {
            icon: ShoppingBag,
            label: 'Products',
            href: '/dashboard/products',
            active: currentPage === 'products',
        },
        {
            icon: Package,
            label: 'Orders',
            href: '/dashboard/orders',
            active: currentPage === 'orders',
        },
        {
            icon: CreditCard,
            label: 'Payouts',
            href: '/dashboard/payouts',
            active: currentPage === 'payouts',
        },
        {
            icon: Settings,
            label: 'Settings',
            href: '/dashboard/settings',
            active: currentPage === 'settings',
        },
    ];

    const navItems = customNavItems || defaultResellerItems;

    return (
        <div className="min-h-screen flex bg-bg-secondary font-body theme-jaipur">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-jaipur-burgundy text-white transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    } shadow-2xl`}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 p-6 border-b border-white/5">
                    <img
                        src="/images/logo.png"
                        alt="JewelHaat Logo"
                        className="h-10 w-auto object-contain"
                    />
                    <div>
                        <span className="font-display text-xl font-medium tracking-tight">
                            JewelHaat
                        </span>
                        <span className="block text-[10px] text-jaipur-gold/70 uppercase tracking-[0.2em] font-bold">
                            {role}
                        </span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-500 ${item.active
                                ? 'bg-white/10 text-white border border-white/10 shadow-lg'
                                : 'text-white/50 hover:bg-white/5 hover:text-white'
                                }`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon
                                className={`w-4 h-4 ${item.active ? 'text-jaipur-gold' : ''}`}
                            />
                            <span className="text-sm font-medium tracking-wide">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                {/* Support & Logout */}
                <div className="absolute bottom-6 left-0 right-0 p-4 space-y-1">
                    <SupportCard />

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-white/50 hover:bg-white/5 hover:text-white transition-all duration-300"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm font-medium tracking-wide">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Content */}
            <main className="flex-1 lg:ml-64">
                {/* Mobile Header */}
                <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-border-light px-4 py-3 flex items-center justify-between">
                    <h1 className="font-display text-xl font-semibold text-text-primary">
                        {title || 'Dashboard'}
                    </h1>
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 hover:bg-bg-secondary rounded-lg transition-colors"
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                </div>

                {/* Page Content */}
                {children}
            </main>
        </div>
    );
}
