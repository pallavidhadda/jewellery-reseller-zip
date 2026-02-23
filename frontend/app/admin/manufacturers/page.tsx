'use client';

import { useState, useEffect } from 'react';
import { Search, Users, Store, Loader2, Mail, Phone, X } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import { adminNavItems } from '@/lib/constants/admin';

export default function AdminManufacturersPage() {
    const [manufacturers, setManufacturers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [total, setTotal] = useState(0);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newManufacturer, setNewManufacturer] = useState({
        company_name: '',
        contact_email: '',
        contact_phone: '',
        description: '',
        minimum_markup_percent: 20
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadManufacturers();
    }, [search]);

    const loadManufacturers = async () => {
        setLoading(true);
        try {
            const data = await api.getAdminManufacturers({ search }) as any;
            setManufacturers(data.items || []);
            setTotal(data.total || 0);
        } catch (err) {
            console.error('Failed to load manufacturers', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddManufacturer = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await api.createAdminManufacturer(newManufacturer);
            setIsAddModalOpen(false);
            setNewManufacturer({
                company_name: '',
                contact_email: '',
                contact_phone: '',
                description: '',
                minimum_markup_percent: 20
            });
            loadManufacturers();
        } catch (err) {
            console.error('Failed to add manufacturer', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const navItems = adminNavItems.map(item => ({
        ...item,
        active: item.href === '/admin/manufacturers'
    }));

    return (
        <DashboardLayout
            currentPage="manufacturers"
            role="Registry"
            navItems={navItems}
            title="Manufacturers"
        >
            <div className="p-6 lg:p-10 max-w-7xl mx-auto">
                {/* Header Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search manufacturers..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-border-light rounded-2xl focus:outline-none focus:border-jaipur-gold/50 shadow-sm transition-all"
                        />
                    </div>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-jaipur-gold text-jaipur-burgundy rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-jaipur-gold/90 transition-all shadow-sm active:scale-95"
                    >
                        <Store size={14} /> Add Manufacturer
                    </button>
                </div>

                {/* Content */}
                <div className="bg-white rounded-[2rem] border border-border-light shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-bg-secondary border-b border-border-light">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Company Name</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Contact</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Min. Markup</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-light">
                                {loading ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-20 text-center">
                                            <Loader2 className="w-8 h-8 text-jaipur-gold animate-spin mx-auto" />
                                        </td>
                                    </tr>
                                ) : manufacturers.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-20 text-center text-text-muted font-light">
                                            No manufacturers found matching your criteria.
                                        </td>
                                    </tr>
                                ) : (
                                    manufacturers.map((m) => (
                                        <tr key={m.id} className="hover:bg-bg-secondary/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-jaipur-gold/5 flex items-center justify-center text-jaipur-gold">
                                                        <Store size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-display font-medium text-text-primary">{m.company_name}</p>
                                                        <p className="text-[10px] text-text-muted font-mono">{m.slug}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="space-y-1">
                                                    {m.contact_email && (
                                                        <p className="text-xs text-text-secondary flex items-center gap-1.5 font-light">
                                                            <Mail size={12} className="text-text-muted" /> {m.contact_email}
                                                        </p>
                                                    )}
                                                    {m.contact_phone && (
                                                        <p className="text-xs text-text-secondary flex items-center gap-1.5 font-light">
                                                            <Phone size={12} className="text-text-muted" /> {m.contact_phone}
                                                        </p>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-text-primary">{m.minimum_markup_percent}%</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${m.is_active
                                                    ? 'bg-emerald-100 text-emerald-600'
                                                    : 'bg-red-100 text-red-600'
                                                    }`}>
                                                    {m.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-xs text-text-secondary font-light">
                                                    {new Date(m.created_at).toLocaleDateString()}
                                                </p>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Placeholder */}
                    <div className="px-6 py-4 bg-bg-secondary/30 border-t border-border-light flex justify-between items-center">
                        <p className="text-xs text-text-muted font-light">Showing {manufacturers.length} of {total} manufacturers</p>
                    </div>
                </div>
            </div>

            {/* Add Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-jaipur-burgundy/20 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)} />
                    <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-lg relative z-10 shadow-2xl border border-jaipur-gold/20">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-2xl font-display font-medium text-text-primary tracking-tight">Add Manufacturer</h2>
                                <p className="text-xs text-jaipur-gold font-bold uppercase tracking-widest mt-1 text-center sm:text-left">Register new vendor partner</p>
                            </div>
                            <button onClick={() => setIsAddModalOpen(false)} className="w-10 h-10 rounded-full bg-bg-secondary flex items-center justify-center hover:bg-bg-accent transition-colors">
                                <X size={20} className="text-text-muted" />
                            </button>
                        </div>

                        <form onSubmit={handleAddManufacturer} className="space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">Company Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={newManufacturer.company_name}
                                        onChange={(e) => setNewManufacturer({ ...newManufacturer, company_name: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                        placeholder="e.g. Royal Gems Inc."
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">Email</label>
                                        <input
                                            type="email"
                                            value={newManufacturer.contact_email}
                                            onChange={(e) => setNewManufacturer({ ...newManufacturer, contact_email: e.target.value })}
                                            className="w-full px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                            placeholder="contact@company.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">Phone</label>
                                        <input
                                            type="text"
                                            value={newManufacturer.contact_phone}
                                            onChange={(e) => setNewManufacturer({ ...newManufacturer, contact_phone: e.target.value })}
                                            className="w-full px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                            placeholder="+91..."
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">Min. Markup Percent</label>
                                    <input
                                        type="number"
                                        value={newManufacturer.minimum_markup_percent}
                                        onChange={(e) => setNewManufacturer({ ...newManufacturer, minimum_markup_percent: parseInt(e.target.value) })}
                                        className="w-full px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                        placeholder="20"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">About</label>
                                    <textarea
                                        rows={3}
                                        value={newManufacturer.description}
                                        onChange={(e) => setNewManufacturer({ ...newManufacturer, description: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light resize-none"
                                        placeholder="Brief description of the manufacturer..."
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-jaipur-burgundy text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:shadow-xl hover:shadow-jaipur-burgundy/20 transition-all flex items-center justify-center gap-2 mt-4"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>Register Manufacturer</>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
