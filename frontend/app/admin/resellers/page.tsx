'use client';

import { useState, useEffect } from 'react';
import { Search, Users, Store, Loader2, ExternalLink, Mail, Phone, CheckCircle, XCircle } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import { adminNavItems } from '@/lib/constants/admin';

export default function AdminResellersPage() {
    const [resellers, setResellers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [total, setTotal] = useState(0);

    const navItems = adminNavItems.map(item => ({
        ...item,
        active: item.href === '/admin/resellers'
    }));

    useEffect(() => {
        loadResellers();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => loadResellers(), 400);
        return () => clearTimeout(timer);
    }, [search]);

    const loadResellers = async () => {
        setLoading(true);
        try {
            const data = await api.getAdminResellers({ search }) as any;
            setResellers(data.items || []);
            setTotal(data.total || 0);
        } catch (err) {
            console.error('Failed to load resellers:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (resellerId: number, isActive: boolean) => {
        try {
            await api.updateResellerStatus(resellerId, isActive);
            loadResellers();
        } catch (err) {
            console.error('Failed to update status:', err);
            alert('Failed to update status');
        }
    };

    return (
        <DashboardLayout currentPage="resellers" role="Registry" navItems={navItems} title="Resellers">
            <div className="p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl font-display font-medium text-text-primary">Reseller Management</h1>
                    <p className="text-text-secondary text-sm font-light mt-1">{total} registered resellers</p>
                </div>

                {/* Search */}
                <div className="mb-8 relative max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                        type="text"
                        placeholder="Search by business name..."
                        className="w-full pl-10 pr-4 py-3 bg-white border border-border-light rounded-xl text-sm outline-none focus:border-jaipur-gold/50 transition-all font-light"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="w-8 h-8 animate-spin text-jaipur-gold" />
                    </div>
                ) : resellers.length === 0 ? (
                    <div className="bg-white rounded-[2rem] border border-border-light p-16 text-center">
                        <Users className="w-12 h-12 mx-auto text-text-muted/30 mb-4" />
                        <h3 className="text-lg font-display text-text-primary mb-2">No Resellers Found</h3>
                        <p className="text-text-secondary font-light text-sm">
                            {search ? `No resellers matching "${search}".` : 'No resellers have registered yet.'}
                        </p>
                    </div>
                ) : (
                    <div className="bg-white rounded-[2rem] border border-border-light overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-border-light bg-bg-secondary/30">
                                        <th className="text-left p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Business / Contact</th>
                                        <th className="text-left p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Slug</th>
                                        <th className="text-center p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Status</th>
                                        <th className="text-center p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Commission</th>
                                        <th className="text-right p-5 text-[10px] font-bold uppercase tracking-widest text-text-muted">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {resellers.map((r) => (
                                        <tr key={r.id} className="border-b border-border-light/50 hover:bg-bg-secondary/20 transition-colors">
                                            <td className="p-5">
                                                <div>
                                                    <p className="font-display font-medium text-text-primary">{r.business_name || 'Unnamed'}</p>
                                                    <div className="flex flex-col gap-1 mt-1">
                                                        {r.user?.email && (
                                                            <p className="text-[10px] text-text-muted flex items-center gap-1 font-light italic">
                                                                <Mail size={10} /> {r.user.email}
                                                            </p>
                                                        )}
                                                        {r.phone && (
                                                            <p className="text-[10px] text-text-muted flex items-center gap-1 font-light italic">
                                                                <Phone size={10} /> {r.phone}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-5 text-text-secondary font-light">{r.slug || '—'}</td>
                                            <td className="p-5 text-center">
                                                <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${r.user?.is_active
                                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                                    : 'bg-amber-50 text-amber-600 border border-amber-200'
                                                    }`}>
                                                    {r.user?.is_active ? 'Active / Approved' : 'Pending / Disabled'}
                                                </span>
                                            </td>
                                            <td className="p-5 text-center text-text-secondary">{r.commission_rate || 0}%</td>
                                            <td className="p-5 text-right">
                                                <div className="flex items-center justify-end gap-3">
                                                    <button
                                                        onClick={() => handleToggleStatus(r.id, !r.user?.is_active)}
                                                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${r.user?.is_active
                                                            ? 'text-red-500 hover:bg-red-50'
                                                            : 'bg-emerald-500 text-white hover:bg-emerald-600'
                                                            }`}
                                                    >
                                                        {r.user?.is_active ? 'Disable' : 'Approve'}
                                                    </button>
                                                    {r.slug && r.is_published && (
                                                        <a
                                                            href={`/store/${r.slug}`}
                                                            target="_blank"
                                                            className="p-1.5 text-jaipur-burgundy hover:bg-jaipur-gold/10 rounded-lg transition-all"
                                                            title="View Store"
                                                        >
                                                            <ExternalLink size={14} />
                                                        </a>
                                                    )}
                                                </div>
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
