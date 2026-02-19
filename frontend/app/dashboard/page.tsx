'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    TrendingUp, DollarSign, ShoppingCart, Eye, Gem, ArrowRight
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import type { DashboardStats } from '@/lib/types/dashboard';

export default function DashboardPage() {
    const { reseller } = useAuth();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const data = await api.getDashboardStats();
            setStats(data as DashboardStats);
        } catch (err) {
            console.error('Failed to load dashboard stats:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout currentPage="overview">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: 'url("/lib/patterns/mandala-1.svg")', backgroundSize: '400px', backgroundPosition: 'center center' }} />

            {/* Header */}
            <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-border-light px-6 lg:px-10 py-5">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-display font-medium text-text-primary tracking-tight">Dashboard</h1>
                        <p className="text-xs text-text-muted font-light uppercase tracking-widest mt-1">Managing {reseller?.business_name || 'Your Boutique'}</p>
                    </div>

                    <div className="flex items-center gap-4">
                        {reseller?.is_published && reseller?.slug && (
                            <a
                                href={`/store/${reseller.slug}`}
                                target="_blank"
                                className="px-5 py-2.5 bg-neutral-900 text-white rounded-full flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest hover:bg-jaipur-burgundy transition-all active:scale-95 shadow-lg shadow-black/10"
                            >
                                <Eye className="w-4 h-4" />
                                Launch Store
                            </a>
                        )}
                    </div>
                </div>
            </header>

            <div className="p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">
                {loading ? (
                    <div className="flex items-center justify-center h-[60vh]">
                        <div className="w-8 h-8 border-[3px] border-jaipur-gold/20 border-t-jaipur-gold rounded-full animate-spin" />
                    </div>
                ) : (
                    <>
                        {/* Stats Grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                            {[
                                {
                                    label: 'Total Revenue',
                                    value: `₹${(stats?.total_revenue || 0).toLocaleString()}`,
                                    icon: DollarSign,
                                    color: 'text-text-primary',
                                    bg: 'bg-bg-secondary'
                                },
                                {
                                    label: 'Total Orders',
                                    value: stats?.total_orders || 0,
                                    icon: ShoppingCart,
                                    color: 'text-jaipur-burgundy',
                                    bg: 'bg-jaipur-burgundy/5'
                                },
                                {
                                    label: 'Total Earnings',
                                    value: `₹${(stats?.total_commission || 0).toLocaleString()}`,
                                    icon: TrendingUp,
                                    color: 'text-jaipur-gold',
                                    bg: 'bg-jaipur-gold/5'
                                },
                                {
                                    label: 'Live Products',
                                    value: stats?.total_products || 0,
                                    icon: Gem,
                                    color: 'text-text-primary',
                                    bg: 'bg-bg-secondary'
                                },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-7 rounded-[2rem] border border-border-light shadow-sm hover:shadow-xl hover:border-jaipur-gold/20 transition-all duration-500 group">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-3 ${stat.bg} rounded-2xl group-hover:scale-110 transition-transform duration-500`}>
                                            <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1">{stat.label}</p>
                                    <p className="text-2xl font-bold font-display text-text-primary">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Secondary Sections */}
                        <div className="grid lg:grid-cols-2 gap-8 mb-10">
                            <div className="bg-white p-8 rounded-[2.5rem] border border-border-light shadow-sm">
                                <h3 className="font-display text-xl font-medium mb-6 text-text-primary flex items-center gap-2">
                                    Monthly Performance
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between py-4 border-b border-bg-secondary">
                                        <span className="text-sm text-text-secondary font-light">Total Conversions</span>
                                        <span className="font-semibold text-text-primary">{stats?.orders_this_month || 0}</span>
                                    </div>
                                    <div className="flex items-center justify-between py-4 border-b border-bg-secondary">
                                        <span className="text-sm text-text-secondary font-light">Gross Sales</span>
                                        <span className="font-semibold text-text-primary">₹{(stats?.revenue_this_month || 0).toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center justify-between py-4">
                                        <span className="text-sm text-text-secondary font-light">Net Commission</span>
                                        <span className="font-display text-lg font-medium text-jaipur-gold">₹{(stats?.commission_this_month || 0).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-jaipur-burgundy p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />

                                <h3 className="font-display text-xl font-medium mb-2 text-white/90">Wallet Balance</h3>
                                <p className="text-xs text-jaipur-gold font-bold uppercase tracking-widest mb-10">Available</p>

                                <div className="mb-10">
                                    <p className="text-4xl font-display font-medium text-white mb-2">
                                        ₹{(stats?.pending_payout || 0).toLocaleString()}
                                    </p>
                                    <p className="text-white/40 text-xs font-light tracking-wide">Ready for concierge withdrawal</p>
                                </div>

                                <Link href="/dashboard/payouts" className="inline-flex items-center gap-2 px-6 py-3 bg-jaipur-gold text-jaipur-burgundy rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all shadow-lg active:scale-95">
                                    Withdraw Funds <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </DashboardLayout>
    );
}
