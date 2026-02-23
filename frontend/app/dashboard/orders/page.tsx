'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Search, Filter, ChevronRight, Eye, MoreVertical, Download,
    Package, Calendar, X, Clock, MapPin, Phone, Mail, User,
    CheckCircle, Truck, AlertCircle
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import type { Order } from '@/lib/types/dashboard';

export default function OrdersPage() {
    const { reseller } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    useEffect(() => {
        loadOrders();
    }, [statusFilter]);

    const loadOrders = async () => {
        setLoading(true);
        try {
            const data = await api.getOrders({ status_filter: statusFilter });
            const orderList = Array.isArray(data) ? data : (data as any).items || [];
            setOrders(orderList as Order[]);
        } catch (err) {
            console.error('Failed to load orders:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (orderId: number, newStatus: string) => {
        setUpdatingStatus(true);
        try {
            await api.updateOrderStatus(orderId, newStatus);
            // Update local state
            setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus as any } : o));
            if (selectedOrder?.id === orderId) {
                setSelectedOrder({ ...selectedOrder, status: newStatus as any });
            }
        } catch (err) {
            console.error('Failed to update status:', err);
            alert('Failed to update order status');
        } finally {
            setUpdatingStatus(false);
        }
    };

    const downloadOrdersCSV = () => {
        if (!orders.length) return;

        const headers = ['Order Number', 'Date', 'Customer Name', 'Email', 'Status', 'Total Amount', 'Commission'];
        const csvContent = [
            headers.join(','),
            ...orders.map(order => [
                order.order_number,
                new Date(order.created_at).toLocaleDateString(),
                `"${order.customer_name}"`,
                order.customer_email,
                order.status,
                order.total_amount,
                order.reseller_commission
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `orders_export_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending': return 'bg-amber-500/10 text-amber-600 border border-amber-200';
            case 'confirmed': return 'bg-blue-500/10 text-blue-600 border border-blue-200';
            case 'processing': return 'bg-purple-500/10 text-purple-600 border border-purple-200';
            case 'shipped': return 'bg-indigo-500/10 text-indigo-600 border border-indigo-200';
            case 'delivered': return 'bg-emerald-500/10 text-emerald-600 border border-emerald-200';
            case 'cancelled': return 'bg-red-500/10 text-red-600 border border-red-200';
            default: return 'bg-bg-secondary text-text-muted border border-border-light';
        }
    };

    const filteredOrders = orders.filter(order =>
        order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

    return (
        <DashboardLayout currentPage="orders">
            <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-border-light px-6 lg:px-10 py-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <div>
                            <h1 className="text-2xl font-display font-medium text-text-primary tracking-tight">Orders</h1>
                            <p className="text-xs text-text-muted font-light uppercase tracking-widest mt-1">Track and manage customer orders</p>
                        </div>
                    </div>

                    <button
                        onClick={downloadOrdersCSV}
                        disabled={orders.length === 0}
                        className="flex items-center gap-2 px-5 py-2.5 bg-jaipur-burgundy text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Export CSV</span>
                    </button>
                </div>
            </header>

            <div className="p-4 sm:p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row gap-4 mb-6 sm:mb-8">
                    <div className="relative flex-1 w-full sm:min-w-[200px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                            type="text"
                            placeholder="Search order # or customer..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full h-[50px] pl-11 pr-4 rounded-2xl bg-white border border-border-light text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full sm:w-auto h-[50px] px-4 rounded-2xl bg-white border border-border-light text-sm outline-none focus:border-jaipur-gold/30 transition-all sm:min-w-[180px] font-light"
                    >
                        <option value="">All Statuses</option>
                        {statuses.map(s => (
                            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-white rounded-[2rem] border border-border-light overflow-hidden shadow-sm text-neutral-900">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left block md:table">
                            <thead className="hidden md:table-header-group">
                                <tr className="border-b border-border-light bg-bg-secondary/50 whitespace-nowrap md:table-row">
                                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest leading-none">Order Info</th>
                                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest leading-none">Customer</th>
                                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest leading-none">Status</th>
                                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest text-right leading-none">Amount</th>
                                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest text-right leading-none">Commission</th>
                                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-widest leading-none"></th>
                                </tr>
                            </thead>
                            <tbody className="block md:table-row-group p-4 md:p-0">
                                {loading ? (
                                    <tr className="block md:table-row">
                                        <td colSpan={6} className="block md:table-cell px-6 py-24 text-center">
                                            <div className="w-8 h-8 border-[3px] border-jaipur-gold/20 border-t-jaipur-gold rounded-full animate-spin mx-auto" />
                                        </td>
                                    </tr>
                                ) : filteredOrders.length === 0 ? (
                                    <tr className="block md:table-row">
                                        <td colSpan={6} className="block md:table-cell px-6 py-24 text-center">
                                            <div className="w-16 h-16 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                                                <Package className="w-8 h-8 text-text-muted" />
                                            </div>
                                            <p className="font-display text-lg text-text-primary mb-1">No orders yet</p>
                                            <p className="text-text-muted font-light">Your sales will appear here.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredOrders.map((order) => (
                                        <tr key={order.id} className="block md:table-row border border-border-light md:border-0 md:border-b border-b-border-light hover:bg-bg-secondary/30 transition-colors group cursor-pointer mb-4 md:mb-0 rounded-2xl md:rounded-none overflow-hidden" onClick={() => setSelectedOrder(order)}>
                                            <td className="block md:table-cell p-4 md:px-6 md:py-5 border-b md:border-none border-border-light/50">
                                                <div className="flex justify-between items-start md:block">
                                                    <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest">Order Info</span>
                                                    <div className="text-right md:text-left">
                                                        <div className="font-bold text-text-primary group-hover:text-jaipur-burgundy transition-colors leading-none">
                                                            {order.order_number}
                                                        </div>
                                                        <div className="text-[11px] text-text-muted flex items-center justify-end md:justify-start gap-1 mt-1.5 font-medium leading-none">
                                                            <Calendar className="w-3 h-3" />
                                                            {new Date(order.created_at).toLocaleDateString()}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="block md:table-cell p-4 md:px-6 md:py-5 border-b md:border-none border-border-light/50 bg-bg-secondary/10 md:bg-transparent">
                                                <div className="flex justify-between items-start md:block">
                                                    <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">Customer</span>
                                                    <div className="text-right md:text-left">
                                                        <div className="font-medium text-text-primary leading-none">{order.customer_name}</div>
                                                        <div className="text-xs text-text-secondary font-light mt-1.5 leading-none">{order.customer_email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="block md:table-cell p-4 md:px-6 md:py-5 border-b md:border-none border-border-light/50 flex justify-between items-center md:table-cell">
                                                <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest">Status</span>
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wide inline-block leading-none ${getStatusColor(order.status)}`}>
                                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="block md:table-cell p-4 md:px-6 md:py-5 border-b md:border-none border-border-light/50 flex justify-between items-center md:table-cell text-right font-medium text-text-primary leading-none">
                                                <span className="md:hidden text-[10px] font-bold text-text-muted uppercase tracking-widest">Amount</span>
                                                ₹{order.total_amount.toLocaleString()}
                                            </td>
                                            <td className="block md:table-cell p-4 md:px-6 md:py-5 flex justify-between items-center md:table-cell text-right text-emerald-600 font-bold leading-none bg-emerald-50/30 md:bg-transparent">
                                                <span className="md:hidden text-[10px] font-bold text-emerald-600/60 uppercase tracking-widest">Commission</span>
                                                ₹{order.reseller_commission.toLocaleString()}
                                            </td>
                                            <td className="hidden md:table-cell px-4 md:px-6 py-4 md:py-5 text-right">
                                                <button className="p-2 hover:bg-bg-secondary rounded-lg transition-colors text-text-muted hover:text-text-primary">
                                                    <ChevronRight className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Order Details Modal */}
            {
                selectedOrder && (
                    <div className="fixed inset-0 z-50 flex flex-col items-center justify-end sm:justify-center bg-black/40 backdrop-blur-sm p-0 sm:p-4 text-neutral-900">
                        <div className="w-full max-w-xl max-h-[90vh] sm:max-h-[95vh] h-auto bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom sm:slide-in-from-right duration-300">
                            <header className="px-6 sm:px-8 py-4 sm:py-6 border-b border-border-light flex items-center justify-between bg-bg-secondary/30">
                                <div>
                                    <h2 className="text-xl font-display font-medium text-text-primary tracking-tight">Order Details</h2>
                                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-0.5">{selectedOrder?.order_number}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="w-10 h-10 rounded-full bg-white border border-border-light flex items-center justify-center hover:bg-bg-secondary transition-colors"
                                >
                                    <X className="w-5 h-5 text-text-muted" />
                                </button>
                            </header>

                            <div className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-10">
                                    <div className="space-y-4 sm:space-y-6">
                                        <div>
                                            <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mb-3">Customer Details</p>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-3 text-sm text-text-primary">
                                                    <User className="w-4 h-4 text-jaipur-gold" />
                                                    {selectedOrder?.customer_name}
                                                </div>
                                                <div className="flex items-center gap-3 text-sm text-text-secondary">
                                                    <Mail className="w-4 h-4 text-jaipur-gold" />
                                                    {selectedOrder?.customer_email}
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mb-3">Order Status</p>
                                            <select
                                                disabled={updatingStatus}
                                                value={selectedOrder?.status}
                                                onChange={(e) => selectedOrder && handleUpdateStatus(selectedOrder.id, e.target.value)}
                                                className={`w-full px-4 py-3 rounded-xl border border-border-light text-sm font-medium outline-none focus:border-jaipur-gold/30 transition-all ${updatingStatus ? 'opacity-50' : ''}`}
                                            >
                                                {statuses.map(s => (
                                                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mb-3">Order Info</p>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-3 text-sm text-text-primary">
                                                    <Calendar className="w-4 h-4 text-jaipur-gold" />
                                                    {selectedOrder && new Date(selectedOrder.created_at).toLocaleDateString()}
                                                </div>
                                                <div className="flex items-center gap-3 text-sm text-text-secondary">
                                                    <Clock className="w-4 h-4 text-jaipur-gold" />
                                                    {selectedOrder && new Date(selectedOrder.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </div>

                                        <div className={`p-4 rounded-2xl ${getStatusColor(selectedOrder?.status || '')} text-center`}>
                                            <p className="text-[9px] font-bold uppercase tracking-widest mb-1">Current Status</p>
                                            <p className="text-xs font-bold uppercase">{selectedOrder?.status}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-10">
                                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">Order Items</p>
                                    <div className="space-y-3">
                                        {selectedOrder?.items.map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-bg-secondary/50 border border-border-light">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-white border border-border-light flex items-center justify-center">
                                                        <Package className="w-5 h-5 text-jaipur-gold" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-text-primary">{item.product_name}</p>
                                                        <p className="text-[10px] text-text-muted uppercase font-bold tracking-tighter">Quantity: {item.quantity}</p>
                                                    </div>
                                                </div>
                                                <p className="text-sm font-bold text-text-primary">₹{item.subtotal.toLocaleString()}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-6 rounded-[2rem] bg-jaipur-burgundy/5 border border-jaipur-burgundy/10 space-y-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-text-secondary font-light">Subtotal</span>
                                        <span className="text-text-primary font-medium">₹{selectedOrder?.total_amount.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-4 border-t border-jaipur-burgundy/10">
                                        <span className="text-text-primary font-bold uppercase tracking-widest text-[11px]">Total Earned</span>
                                        <span className="text-emerald-600 text-xl font-bold tracking-tight">₹{selectedOrder?.reseller_commission.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            <footer className="p-6 sm:p-8 border-t border-border-light bg-bg-secondary/30">
                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="w-full py-4 rounded-full bg-white border border-border-light text-text-primary text-[11px] font-bold uppercase tracking-widest hover:bg-bg-secondary transition-all"
                                >
                                    Close Details
                                </button>
                            </footer>
                        </div>
                    </div>
                )
            }
        </DashboardLayout >
    );
}
