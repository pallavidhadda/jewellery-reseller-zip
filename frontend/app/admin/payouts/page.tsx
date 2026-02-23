'use client';

import { useState, useEffect } from 'react';
import { CreditCard, Loader2, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import { adminNavItems } from '@/lib/constants/admin';

export default function AdminPayoutsPage() {
    const [payouts, setPayouts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('');
    const [total, setTotal] = useState(0);

    const navItems = adminNavItems.map(item => ({
        ...item,
        active: item.href === '/admin/payouts'
    }));

    useEffect(() => {
        loadPayouts();
    }, [statusFilter]);

    const loadPayouts = async () => {
        setLoading(true);
        try {
            const data = await api.getAdminPayouts({ status: statusFilter || undefined }) as any;
            setPayouts(data.items || []);
            setTotal(data.total || 0);
        } catch (err) {
            console.error('Failed to load payouts:', err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'processing': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'failed': return 'bg-red-50 text-red-600 border-red-200';
            default: return 'bg-gray-100 text-gray-500 border-gray-200';
        }
    };

    return (
        <DashboardLayout currentPage="payouts" role="Registry" navItems={navItems} title="Payouts">
            <div className="p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-display font-medium text-text-primary">Payout Management</h1>
                        <p className="text-text-secondary text-sm font-light mt-1">{total} total payouts</p>
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 bg-white border border-border-light rounded-xl text-sm outline-none focus:border-jaipur-gold/50 transition-all font-light min-w-[160px]"
                    >
                        <option value="">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="completed">Completed</option>
                        <option value="failed">Failed</option>
                    </select>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="w-8 h-8 animate-spin text-jaipur-gold" />
                    </div>
                ) : payouts.length === 0 ? (
                    <div className="bg-white rounded-[2rem] border border-border-light p-16 text-center">
                        <CreditCard className="w-12 h-12 mx-auto text-text-muted/30 mb-4" />
                        <h3 className="text-lg font-display text-text-primary mb-2">No Payouts Found</h3>
                        <p className="text-text-secondary font-light text-sm">
                            {statusFilter ? `No payouts with status "${statusFilter}".` : 'No payout requests have been made yet.'}
                        </p>
                    </div>
                ) : (
                    <div className="bg-white rounded-[2rem] border border-border-light overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-border-light bg-bg-secondary/30">
                                        <th className="text-left p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">ID</th>
                                        <th className="text-left p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Reseller</th>
                                        <th className="text-center p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Status</th>
                                        <th className="text-right p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Amount</th>
                                        <th className="text-right p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Requested</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payouts.map((payout) => (
                                        <tr key={payout.id} className="border-b border-border-light/50 hover:bg-bg-secondary/20 transition-colors">
                                            <td className="p-5 font-medium text-text-primary">#{payout.id}</td>
                                            <td className="p-5 text-text-secondary font-light">Reseller #{payout.reseller_id}</td>
                                            <td className="p-5 text-center">
                                                <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getStatusColor(payout.status)}`}>
                                                    {payout.status}
                                                </span>
                                            </td>
                                            <td className="p-5 text-right font-medium text-text-primary">₹{(payout.amount || 0).toLocaleString()}</td>
                                            <td className="p-5 text-right text-text-muted font-light text-xs">
                                                {payout.requested_at ? new Date(payout.requested_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
