'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    LayoutDashboard, Users, Package, CreditCard,
    Settings, Store, TrendingUp,
    DollarSign, ShoppingCart, AlertCircle, CheckCircle,
    Clock, ArrowRight, Gem
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import type { NavItem } from '@/lib/types/dashboard';
import { adminNavItems } from '@/lib/constants/admin';

interface AdminStats {
    resellers: { total: number; active: number; new_this_month: number };
    manufacturers: { total: number };
    products: { total: number };
    orders: { total: number; pending: number; this_month: number };
    revenue: { total: number; this_month: number; total_commission: number };
    payouts: { pending: number };
}

export default function AdminPage() {
    const { user } = useAuth();
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const data = await api.getAdminDashboard();
            setStats(data as AdminStats);
        } catch (err: any) {
            setError(err.message || 'Failed to load dashboard');
        } finally {
            setLoading(false);
        }
    };

    const navItems = adminNavItems.map(item => ({
        ...item,
        active: item.href === '/admin'
    }));

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4 bg-bg-primary">
                <div className="card max-w-md w-full text-center bg-white shadow-xl">
                    <AlertCircle className="w-16 h-16 mx-auto text-jaipur-burgundy mb-4" />
                    <h1 className="text-2xl font-display font-medium mb-2 text-text-primary">Access Denied</h1>
                    <p className="text-text-secondary font-light mb-6">{error}</p>
                    <div className="space-y-3">
                        <Link href="/login" className="btn-primary block shadow-gold">
                            Login as Admin
                        </Link>
                        <p className="text-[11px] text-text-muted font-bold uppercase tracking-widest">
                            Admin: admin@jewelryplatform.com / admin123
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <DashboardLayout
            currentPage="overview"
            role="Registry"
            navItems={navItems}
            title="Overview"
        >
            <div className="p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">

                {loading ? (
                    <div className="flex items-center justify-center h-[60vh]">
                        <div className="w-8 h-8 border-[3px] border-jaipur-gold/20 border-t-jaipur-gold rounded-full animate-spin" />
                    </div>
                ) : stats ? (
                    <>
                        {/* Stats Grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                            <div className="bg-white p-7 rounded-[2rem] border border-border-light shadow-sm transition-all duration-500">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-jaipur-gold/5 rounded-2xl group-hover:bg-jaipur-gold/10 transition-colors">
                                        <DollarSign className="w-5 h-5 text-jaipur-gold" />
                                    </div>
                                </div>
                                <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1">Gross Revenue</p>
                                <p className="text-2xl font-bold text-text-primary font-display">₹{stats.revenue.total.toLocaleString()}</p>
                            </div>

                            <div className="bg-white p-7 rounded-[2rem] border border-border-light shadow-sm transition-all duration-500">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-jaipur-burgundy/5 rounded-2xl transition-colors">
                                        <Users className="w-5 h-5 text-jaipur-burgundy" />
                                    </div>
                                </div>
                                <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1">Active Resellers</p>
                                <p className="text-2xl font-bold text-text-primary font-display">{stats.resellers.active}</p>
                            </div>

                            <div className="bg-white p-7 rounded-[2rem] border border-border-light shadow-sm transition-all duration-500">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-neutral-900/5 rounded-2xl transition-colors">
                                        <ShoppingCart className="w-5 h-5 text-neutral-900" />
                                    </div>
                                </div>
                                <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1">Total Orders</p>
                                <p className="text-2xl font-bold text-text-primary font-display">{stats.orders.total}</p>
                            </div>

                            <div className="bg-white p-7 rounded-[2rem] border border-border-light shadow-sm transition-all duration-500">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-jaipur-gold/5 rounded-2xl transition-colors">
                                        <Package className="w-5 h-5 text-jaipur-gold" />
                                    </div>
                                </div>
                                <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1">Jewelry Library</p>
                                <p className="text-2xl font-bold text-text-primary font-display">{stats.products.total}</p>
                            </div>
                        </div>

                        {/* Secondary Sections */}
                        <div className="grid lg:grid-cols-3 gap-8 mb-10">
                            <div className="bg-white p-8 rounded-[2.5rem] border border-border-light shadow-sm lg:col-span-1">
                                <h3 className="font-display text-xl font-medium mb-6 text-text-primary">Platform Pulse</h3>
                                <div className="space-y-4">
                                    {[
                                        { label: 'Total Resellers', value: stats.resellers.total },
                                        { label: 'Verified Manufacturers', value: stats.manufacturers.total },
                                        { label: 'Published Stores', value: stats.resellers.active },
                                        { label: 'Global Catalog', value: stats.products.total },
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center py-4 border-b border-bg-secondary last:border-0">
                                            <span className="text-sm text-text-secondary font-light">{item.label}</span>
                                            <span className="font-medium text-text-primary">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-jaipur-burgundy p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                                <h3 className="font-display text-xl font-medium mb-2 text-white/90">Pending Settlements</h3>
                                <p className="text-xs text-jaipur-gold font-bold uppercase tracking-widest mb-10">Reseller Payouts</p>

                                <div className="mb-10">
                                    <p className="text-4xl font-display font-medium text-white mb-2">
                                        ₹{stats.payouts.pending.toLocaleString()}
                                    </p>
                                    <p className="text-white/50 text-xs font-light">Accrued over the last 14 days</p>
                                </div>

                                <Link href="/admin/payouts" className="inline-flex items-center gap-2 px-6 py-3 bg-jaipur-gold text-jaipur-burgundy rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all shadow-lg active:scale-95">
                                    Process Payouts <ArrowRight size={14} />
                                </Link>
                            </div>

                            <div className="bg-white p-8 rounded-[2.5rem] border border-border-light shadow-sm flex flex-col justify-between">
                                <div>
                                    <h3 className="font-display text-xl font-medium mb-2 text-text-primary">Monthly Velocity</h3>
                                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mb-8">Performance Snapshot</p>

                                    <div className="text-center py-4">
                                        <p className="text-4xl font-display font-medium text-text-primary mb-2">
                                            {stats.orders.this_month}
                                        </p>
                                        <p className="text-text-secondary text-xs font-light italic">Successful conversions this cycle</p>
                                    </div>
                                </div>

                                <Link href="/admin/orders" className="w-full flex items-center justify-center gap-2 py-4 bg-bg-secondary hover:bg-bg-accent text-text-primary rounded-2xl text-xs font-bold uppercase tracking-widest transition-all">
                                    Audit History
                                </Link>
                            </div>
                        </div>

                        {/* Orchestration Tools */}
                        <div className="bg-white p-10 rounded-[3rem] border border-border-light shadow-sm">
                            <h3 className="font-display text-2xl font-medium mb-10 text-text-primary">Registry Coordination</h3>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    { label: 'Resellers', sub: 'Audit & Enable', icon: Users, color: 'text-jaipur-gold', href: '/admin/resellers' },
                                    { label: 'Inventory', sub: 'Standardize Stock', icon: Package, color: 'text-text-primary', href: '/admin/orders' },
                                    { label: 'Settlements', sub: 'Payout Queue', icon: CreditCard, color: 'text-emerald-600', href: '/admin/payouts' },
                                    { label: 'Concierge', sub: 'Support Flux', icon: Gem, color: 'text-jaipur-burgundy', href: '/' },
                                ].map((action, i) => (
                                    <Link key={i} href={action.href} className="group p-6 rounded-[2rem] bg-bg-secondary hover:bg-white border border-transparent hover:border-jaipur-gold/20 hover:shadow-xl transition-all duration-500">
                                        <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-bg-secondary flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:rotate-12">
                                            <action.icon className={`w-6 h-6 ${action.color}`} />
                                        </div>
                                        <p className="font-display text-lg font-medium text-text-primary tracking-tight">{action.label}</p>
                                        <p className="text-xs text-text-muted font-light mt-1">{action.sub}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="bg-white rounded-[3rem] border border-border-light shadow-xl text-center py-20">
                        <AlertCircle className="w-16 h-16 mx-auto text-jaipur-gold/20 mb-6" />
                        <h3 className="text-2xl font-display font-medium text-text-primary mb-2">Vault Synchronizing</h3>
                        <p className="text-text-secondary font-light">Unable to retrieve registry data at this moment.</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
