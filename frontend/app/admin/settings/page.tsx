'use client';

import { useState, useEffect } from 'react';
import { Settings, User, Shield, Mail, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { adminNavItems } from '@/lib/constants/admin';
import api from '@/lib/api';

export default function AdminSettingsPage() {
    const { user } = useAuth();
    const [emailForm, setEmailForm] = useState(user?.email || '');
    const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    useEffect(() => {
        if (user?.email) setEmailForm(user.email);
    }, [user]);

    const handleUpdateEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        try {
            await api.updateProfile({ email: emailForm });
            setMessage({ type: 'success', text: 'Email updated successfully. Please login again if needed.' });
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to update email' });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            setMessage({ type: 'error', text: 'New passwords do not match' });
            return;
        }
        setLoading(true);
        setMessage(null);
        try {
            await api.updateProfile({ password: passwords.new });
            setMessage({ type: 'success', text: 'Password updated successfully' });
            setPasswords({ current: '', new: '', confirm: '' });
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to update password' });
        } finally {
            setLoading(false);
        }
    };

    const navItems = adminNavItems.map(item => ({
        ...item,
        active: item.href === '/admin/settings'
    }));

    return (
        <DashboardLayout currentPage="settings" role="Registry" navItems={navItems} title="Settings">
            <div className="p-6 lg:p-10 relative z-10 max-w-3xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl font-display font-medium text-text-primary">Platform Settings</h1>
                    <p className="text-text-secondary text-sm font-light mt-1">Admin profile & platform configuration</p>
                </div>

                {message && (
                    <div className={`mb-6 p-4 rounded-xl text-sm ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                        {message.text}
                    </div>
                )}

                {/* Admin Profile Card */}
                <div className="bg-white rounded-[2rem] border border-border-light p-8 mb-8">
                    <h2 className="font-display text-lg font-medium text-text-primary mb-6 flex items-center gap-2">
                        <Shield size={18} className="text-jaipur-gold" /> Admin Profile
                    </h2>

                    <div className="space-y-8">
                        {/* Email Section */}
                        <form onSubmit={handleUpdateEmail} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">Email Address</label>
                                <div className="flex gap-3">
                                    <input
                                        type="email"
                                        value={emailForm}
                                        onChange={(e) => setEmailForm(e.target.value)}
                                        className="flex-1 px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                    />
                                    <button
                                        type="submit"
                                        disabled={loading || emailForm === user?.email}
                                        className="px-6 py-3.5 bg-jaipur-burgundy text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:shadow-lg transition-all active:scale-95 disabled:opacity-50"
                                    >
                                        Update
                                    </button>
                                </div>
                            </div>
                        </form>

                        {/* Password Section */}
                        <form onSubmit={handleUpdatePassword} className="space-y-4 pt-4 border-t border-border-light">
                            <h3 className="text-sm font-medium text-text-primary mb-2">Change Password</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">New Password</label>
                                    <input
                                        type="password"
                                        value={passwords.new}
                                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 ml-1">Confirm Password</label>
                                    <input
                                        type="password"
                                        value={passwords.confirm}
                                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-bg-secondary border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading || !passwords.new}
                                className="w-full py-4 bg-white border border-border-light text-text-primary rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-bg-secondary transition-all active:scale-95 disabled:opacity-50"
                            >
                                Change Password
                            </button>
                        </form>
                    </div>
                </div>

                {/* Platform Config */}
                <div className="bg-white rounded-[2rem] border border-border-light p-8">
                    <h2 className="font-display text-lg font-medium text-text-primary mb-6 flex items-center gap-2">
                        <Settings size={18} className="text-jaipur-gold" /> Platform Configuration
                    </h2>
                    <div className="space-y-4">
                        {[
                            { label: 'Default Commission Rate', value: '10%', description: 'Applied to new resellers' },
                            { label: 'Minimum Markup', value: '15%', description: 'Minimum reseller markup on products' },
                            { label: 'Payout Cycle', value: '14 days', description: 'Time between automatic payout processing' },
                            { label: 'AI Analysis', value: 'Google Gemini', description: 'AI provider for product image analysis' },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 border border-border-light rounded-xl hover:bg-bg-secondary/20 transition-colors">
                                <div>
                                    <p className="text-sm font-medium text-text-primary">{item.label}</p>
                                    <p className="text-xs text-text-muted font-light">{item.description}</p>
                                </div>
                                <span className="text-sm font-medium text-text-primary bg-bg-secondary px-3 py-1.5 rounded-lg">{item.value}</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-text-muted font-light mt-6 text-center">
                        Platform configuration changes require backend deployment. Contact system administrator.
                    </p>
                </div>
            </div>
        </DashboardLayout>
    );
}
