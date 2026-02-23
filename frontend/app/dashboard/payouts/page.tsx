'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    DollarSign, TrendingUp, ArrowDownToLine, History, Check, AlertCircle, Loader2, X
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import type { Payout } from '@/lib/types/dashboard';

interface PayoutBalance {
    available: number;
    pending: number;
    total_paid: number;
    total_earned: number;
}

export default function PayoutsPage() {
    const { reseller } = useAuth();
    const [balance, setBalance] = useState<PayoutBalance | null>(null);
    const [history, setHistory] = useState<Payout[]>([]);
    const [loading, setLoading] = useState(true);
    const [requesting, setRequesting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [balanceData, historyData] = await Promise.all([
                api.getPayoutBalance(),
                api.getPayouts()
            ]);
            setBalance(balanceData as PayoutBalance);
            // Safe data handling
            const historyList = Array.isArray(historyData) ? historyData : (historyData as any).items || [];
            setHistory(historyList as Payout[]);
        } catch (err) {
            console.error('Failed to load payout data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleRequestPayout = async () => {
        if (!balance || balance.available < 100) {
            setMessage({ type: 'error', text: 'Minimum payout is ₹100' });
            return;
        }

        setRequesting(true);
        setMessage(null);
        try {
            await api.requestPayout();
            setMessage({ type: 'success', text: 'Payout request submitted successfully!' });
            loadData();
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to request payout' });
        } finally {
            setRequesting(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending': return 'bg-amber-500/10 text-amber-600 border border-amber-200';
            case 'processing': return 'bg-blue-500/10 text-blue-600 border border-blue-200';
            case 'completed': return 'bg-emerald-500/10 text-emerald-600 border border-emerald-200';
            case 'failed': return 'bg-red-500/10 text-red-600 border border-red-200';
            default: return 'bg-bg-secondary text-text-muted border border-border-light';
        }
    };

    return (
        <DashboardLayout currentPage="payouts">
            <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-border-light px-4 sm:px-6 lg:px-10 py-4 sm:py-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                        <h1 className="text-2xl font-display font-medium text-text-primary tracking-tight">Payouts</h1>
                        <p className="text-xs text-text-muted font-light uppercase tracking-widest mt-1">Manage your earnings and withdrawals</p>
                    </div>
                </div>
            </header>

            <div className="p-4 sm:p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">
                {message && (
                    <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${message.type === 'success' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600' : 'bg-red-500/10 border border-red-500/20 text-red-600'}`}>
                        {message.type === 'success' ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        {message.text}
                        <button onClick={() => setMessage(null)} className="ml-auto">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="w-8 h-8 border-[3px] border-jaipur-gold/20 border-t-jaipur-gold rounded-full animate-spin" />
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-8">
                            <div className="bg-jaipur-burgundy rounded-[2rem] p-6 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-xl" />
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-sm font-medium text-white/80">Available Balance</p>
                                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                                        <DollarSign className="w-5 h-5 text-jaipur-gold" />
                                    </div>
                                </div>
                                <p className="text-3xl font-display font-bold mb-6">₹{(balance?.available || 0).toLocaleString()}</p>
                                <button
                                    onClick={handleRequestPayout}
                                    disabled={requesting || (balance?.available || 0) < 100}
                                    className="w-full py-3 bg-white text-jaipur-burgundy rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-jaipur-gold hover:text-white transition-all shadow-lg flex items-center justify-center gap-2"
                                >
                                    {requesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowDownToLine className="w-4 h-4" />}
                                    Withdraw Funds
                                </button>
                            </div>

                            <div className="bg-white rounded-[2rem] border border-border-light p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-sm font-medium text-text-muted">Total Earned</p>
                                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5" />
                                    </div>
                                </div>
                                <p className="text-3xl font-display font-bold text-text-primary">₹{(balance?.total_earned || 0).toLocaleString()}</p>
                                <p className="text-xs text-text-muted mt-2 font-light">Commission from delivered orders</p>
                            </div>

                            <div className="bg-white rounded-[2rem] border border-border-light p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-sm font-medium text-text-muted">Total Withdrawn</p>
                                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                        <History className="w-5 h-5" />
                                    </div>
                                </div>
                                <p className="text-3xl font-display font-bold text-text-primary">₹{(balance?.total_paid || 0).toLocaleString()}</p>
                                <p className="text-xs text-text-muted mt-2 font-light">Paid out to your bank account</p>
                            </div>
                        </div>

                        <h2 className="text-lg font-display font-medium mb-4 text-text-primary">Payout History</h2>
                        <div className="bg-white rounded-[2rem] border border-border-light overflow-hidden shadow-sm">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left block md:table">
                                    <thead className="hidden md:table-header-group">
                                        <tr className="border-b border-border-light bg-bg-secondary/50 whitespace-nowrap md:table-row">
                                            <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest">Date</th>
                                            <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest">Method</th>
                                            <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest">Status</th>
                                            <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="block md:table-row-group p-4 md:p-0">
                                        {history.length === 0 ? (
                                            <tr className="block md:table-row">
                                                <td colSpan={4} className="block md:table-cell px-6 py-12 text-center text-text-muted font-light italic">
                                                    No payout history found
                                                </td>
                                            </tr>
                                        ) : (
                                            history.map((record) => (
                                                <tr key={record.id} className="block md:table-row border border-border-light md:border-0 md:border-b hover:bg-bg-secondary/30 transition-colors mb-4 md:mb-0 rounded-2xl md:rounded-none overflow-hidden">
                                                    <td className="block md:table-cell p-4 md:px-6 md:py-4 flex justify-between items-center md:table-cell border-b border-border-light/50 md:border-none text-sm font-medium text-text-primary">
                                                        <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest">Date</span>
                                                        {record.requested_at ? new Date(record.requested_at).toLocaleDateString() : 'N/A'}
                                                    </td>
                                                    <td className="block md:table-cell p-4 md:px-6 md:py-4 flex justify-between items-center md:table-cell border-b border-border-light/50 md:border-none text-sm capitalize text-text-secondary bg-bg-secondary/10 md:bg-transparent">
                                                        <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest">Method</span>
                                                        {record.payment_method?.replace('_', ' ') || 'Manual'}
                                                    </td>
                                                    <td className="block md:table-cell p-4 md:px-6 md:py-4 flex justify-between items-center md:table-cell border-b border-border-light/50 md:border-none">
                                                        <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest">Status</span>
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wide ${getStatusColor(record.status)}`}>
                                                            {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                                                        </span>
                                                    </td>
                                                    <td className="block md:table-cell p-4 md:px-6 md:py-4 flex justify-between items-center md:table-cell text-right font-bold text-text-primary bg-bg-secondary/5 md:bg-transparent">
                                                        <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest">Amount</span>
                                                        ₹{record.amount.toLocaleString()}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </DashboardLayout>
    );
}
