'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Plus, Search, Filter, MoreVertical,
    CheckCircle, XCircle, AlertCircle, Loader2,
    Edit, Trash2, Tag, Layers, X, Save
} from 'lucide-react';
import api from '@/lib/api';
import { Product } from '@/lib/types/dashboard';

interface EditForm {
    name: string;
    description: string;
    base_price: number;
    primary_image: string;
    image_file?: string;
    category: string;
    material: string;
    stock_quantity: number;
    is_active: boolean;
    manufacturer_id: string | number;
}

const emptyForm: EditForm = {
    name: '',
    description: '',
    base_price: 0,
    primary_image: '',
    category: '',
    material: '',
    stock_quantity: 0,
    is_active: true,
    manufacturer_id: '',
};

export default function ProductManagement() {
    const [activeTab, setActiveTab] = useState<'catalog' | 'approvals'>('catalog');
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [pendingCount, setPendingCount] = useState(0);

    // Review modal state
    const [reviewProduct, setReviewProduct] = useState<any | null>(null);

    // Edit/Add modal state
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any | null>(null);
    const [form, setForm] = useState<EditForm>(emptyForm);
    const [saving, setSaving] = useState(false);
    const [actionMessage, setActionMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
    const [manufacturers, setManufacturers] = useState<any[]>([]);

    useEffect(() => {
        loadProducts();
        loadManufacturers();
    }, [activeTab]);

    // Load pending count for badge
    useEffect(() => {
        loadPendingCount();
    }, []);

    const loadPendingCount = async () => {
        try {
            const data = await api.getPendingProducts({ per_page: 1 }) as any;
            setPendingCount(data.total || 0);
        } catch { }
    };

    const loadManufacturers = async () => {
        try {
            const data = await api.getAdminManufacturers({ per_page: 100 }) as any;
            setManufacturers(data.items || []);
        } catch (err) {
            console.error('Failed to load manufacturers:', err);
        }
    };

    const loadProducts = async () => {
        setLoading(true);
        try {
            if (activeTab === 'catalog') {
                const data = await api.getGlobalProducts({ search: searchQuery }) as any;
                setProducts(data.items || []);
            } else {
                const data = await api.getPendingProducts() as any;
                setProducts(data.items || []);
            }
            // Always update pending count for the badge
            loadPendingCount();
        } catch (err) {
            console.error('Failed to load products:', err);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (activeTab === 'catalog') loadProducts();
        }, 400);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const showMessage = (text: string, type: 'success' | 'error') => {
        setActionMessage({ text, type });
        setTimeout(() => setActionMessage(null), 3000);
    };

    const handleApprove = async (id: number) => {
        try {
            await api.approveProduct(id);
            showMessage('Product approved successfully', 'success');
            setReviewProduct(null);
            loadProducts();
            loadPendingCount();
        } catch (err) {
            showMessage('Failed to approve product', 'error');
        }
    };

    const handleReject = async (id: number) => {
        const reason = prompt("Enter rejection reason:");
        if (!reason) return;

        try {
            await api.rejectProduct(id, reason);
            showMessage('Product rejected', 'success');
            setReviewProduct(null);
            loadProducts();
            loadPendingCount();
        } catch (err) {
            showMessage('Failed to reject product', 'error');
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this product? This action cannot be undone.")) return;

        try {
            await api.deleteGlobalProduct(id);
            showMessage('Product deleted successfully', 'success');
            loadProducts();
        } catch (err) {
            showMessage('Failed to delete product', 'error');
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setForm({ ...form, image_file: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    const openEditModal = (product: any) => {
        setEditingProduct(product);
        setForm({
            name: product.name || '',
            description: product.description || '',
            base_price: product.base_price || 0,
            primary_image: product.primary_image || '',
            category: product.category || '',
            material: product.material || '',
            stock_quantity: product.stock_quantity || 0,
            is_active: product.is_active ?? true,
            manufacturer_id: product.manufacturer_id || '',
        });
        setShowModal(true);
    };

    const openAddModal = () => {
        setEditingProduct(null);
        setForm(emptyForm);
        setShowModal(true);
    };

    const handleSave = async () => {
        if (!form.name.trim()) {
            showMessage('Product name is required', 'error');
            return;
        }

        setSaving(true);
        try {
            const { image_file, ...productData } = form;
            const payload = { ...productData };

            if (image_file) {
                payload.primary_image = image_file;
            }

            if (editingProduct) {
                await api.updateGlobalProduct(editingProduct.id, payload);
                showMessage('Product updated successfully', 'success');
            } else {
                await api.createGlobalProduct(payload);
                showMessage('Product created successfully', 'success');
            }
            setShowModal(false);
            loadProducts();
        } catch (err) {
            showMessage(`Failed to ${editingProduct ? 'update' : 'create'} product`, 'error');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="bg-white rounded-[3rem] border border-border-light shadow-sm min-h-[600px]">
            {/* Header */}
            <div className="p-8 border-b border-border-light flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="font-display text-2xl font-medium text-text-primary">Product Registry</h2>
                    <p className="text-text-secondary text-sm font-light mt-1">Manage global catalog and reseller inventories</p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('catalog')}
                        className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'catalog'
                            ? 'bg-jaipur-burgundy text-white shadow-lg'
                            : 'bg-bg-secondary text-text-muted hover:bg-bg-accent'
                            }`}
                    >
                        Global Catalog
                    </button>
                    <button
                        onClick={() => setActiveTab('approvals')}
                        className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === 'approvals'
                            ? 'bg-jaipur-burgundy text-white shadow-lg'
                            : 'bg-bg-secondary text-text-muted hover:bg-bg-accent'
                            }`}
                    >
                        Approvals
                        {pendingCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                {pendingCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Action Message */}
            {actionMessage && (
                <div className={`mx-8 mt-4 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 ${actionMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                    {actionMessage.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                    {actionMessage.text}
                </div>
            )}

            {/* Toolbar */}
            <div className="px-8 py-6 flex flex-col md:flex-row gap-4 justify-between items-center bg-bg-secondary/30">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by name, category or material..."
                        className="w-full pl-10 pr-4 py-3 bg-white border border-border-light rounded-xl text-sm outline-none focus:border-jaipur-gold/50 transition-all font-light"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {activeTab === 'catalog' && (
                    <button
                        onClick={openAddModal}
                        className="flex items-center gap-2 px-6 py-3 bg-jaipur-gold text-jaipur-burgundy rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white transition-all shadow-gold active:scale-95"
                    >
                        <Plus size={16} />
                        Add New Product
                    </button>
                )}
            </div>

            {/* Content */}
            <div className="p-8">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-text-muted">
                        <Loader2 className="w-8 h-8 animate-spin mb-4 text-jaipur-gold" />
                        <p className="text-xs font-bold uppercase tracking-widest">Loading Registry...</p>
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-20 border-2 border-dashed border-border-light rounded-3xl">
                        <Layers className="w-12 h-12 mx-auto text-text-muted/30 mb-4" />
                        <h3 className="text-lg font-display text-text-primary mb-2">No Items Found</h3>
                        <p className="text-text-secondary font-light text-sm max-w-md mx-auto">
                            {activeTab === 'catalog'
                                ? searchQuery
                                    ? `No products matching "${searchQuery}".`
                                    : "Your global catalog is empty. Start by adding your first product."
                                : "No products are currently waiting for approval."}
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {products.map((product) => (
                            <div key={product.id} className="group bg-white border border-border-light rounded-2xl p-4 flex items-center justify-between hover:shadow-md transition-all">
                                <div className="flex items-center gap-6 flex-1 min-w-0">
                                    <div className="w-20 h-20 bg-bg-secondary rounded-xl overflow-hidden relative flex-shrink-0 border border-border-light">
                                        <img
                                            src={api.getMediaUrl(product.primary_image) || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200'}
                                            className="w-full h-full object-cover"
                                            alt={product.name}
                                        />
                                        {product.approval_status === 'pending' && (
                                            <div className="absolute inset-0 bg-jaipur-burgundy/10 flex items-center justify-center backdrop-blur-[1px]">
                                                <AlertCircle className="text-white w-6 h-6 drop-shadow-md" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                                            <h3 className="font-display text-lg font-medium text-text-primary truncate">{product.name}</h3>
                                            {product.category && (
                                                <span className="px-2 py-0.5 bg-bg-secondary text-[10px] font-bold uppercase tracking-widest text-text-muted rounded-md">
                                                    {product.category}
                                                </span>
                                            )}
                                            {product.source === 'reseller_upload' && (
                                                <span className="px-2 py-0.5 bg-amber-50 text-[10px] font-bold uppercase tracking-widest text-amber-600 rounded-md border border-amber-200">
                                                    Reseller Upload
                                                </span>
                                            )}
                                            {product.approval_status && product.approval_status !== 'approved' && (
                                                <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded-md ${product.approval_status === 'pending'
                                                    ? 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                                                    : 'bg-red-50 text-red-600 border border-red-200'
                                                    }`}>
                                                    {product.approval_status}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-text-secondary font-light mb-2 line-clamp-1">{product.description}</p>
                                        <div className="flex items-center gap-4 text-xs font-medium text-text-muted">
                                            <span className="flex items-center gap-1"><Tag size={12} /> ₹{(product.base_price || 0).toLocaleString()}</span>
                                            <span>Stock: {product.stock_quantity > 0 ? product.stock_quantity : 'Out of Stock'}</span>
                                            {product.sku && <span className="text-text-muted/60">SKU: {product.sku}</span>}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                                    {activeTab === 'catalog' ? (
                                        <>
                                            <button
                                                onClick={() => openEditModal(product)}
                                                className="p-2 text-text-muted hover:text-jaipur-burgundy hover:bg-jaipur-burgundy/5 rounded-lg transition-colors"
                                                title="Edit product"
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 text-text-muted hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Delete product"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => setReviewProduct(product)}
                                                className="px-4 py-2 border border-jaipur-gold text-jaipur-burgundy hover:bg-jaipur-gold/10 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors"
                                            >
                                                Review
                                            </button>
                                            <button
                                                onClick={() => handleApprove(product.id)}
                                                className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                                title="Approve"
                                            >
                                                <CheckCircle size={20} />
                                            </button>
                                            <button
                                                onClick={() => handleReject(product.id)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Reject"
                                            >
                                                <XCircle size={20} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Review Modal */}
            {reviewProduct && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setReviewProduct(null)}>
                    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row" onClick={e => e.stopPropagation()}>
                        <div className="w-full md:w-1/2 p-4 md:p-8 bg-bg-secondary flex items-center justify-center min-h-[300px]">
                            <img
                                src={api.getMediaUrl(reviewProduct.primary_image) || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'}
                                className="w-full h-full object-contain max-h-[500px] rounded-2xl shadow-xl"
                                alt={reviewProduct.name}
                            />
                        </div>
                        <div className="w-full md:w-1/2 p-8 flex flex-col">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <span className="px-2 py-0.5 bg-jaipur-gold/10 text-[10px] font-bold uppercase tracking-widest text-jaipur-gold rounded-md border border-jaipur-gold/20 mb-2 inline-block">Reviewing Submission</span>
                                    <h2 className="text-3xl font-display font-medium text-text-primary leading-tight">{reviewProduct.name}</h2>
                                </div>
                                <button onClick={() => setReviewProduct(null)} className="p-2 hover:bg-bg-secondary rounded-full transition-colors">
                                    <X size={20} className="text-text-muted" />
                                </button>
                            </div>

                            <div className="flex-1 space-y-6">
                                <div>
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2">Description</h3>
                                    <p className="text-text-secondary font-light text-sm italic">"{reviewProduct.description}"</p>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">Base Price</h3>
                                        <p className="text-lg font-medium text-text-primary">₹{(reviewProduct.base_price || 0).toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">Stock</h3>
                                        <p className="text-lg font-medium text-text-primary">{reviewProduct.stock_quantity} units</p>
                                    </div>
                                    <div>
                                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">Category</h3>
                                        <p className="text-sm font-medium text-text-primary">{reviewProduct.category || '—'}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">Material</h3>
                                        <p className="text-sm font-medium text-text-primary">{reviewProduct.material || '—'}</p>
                                    </div>
                                </div>

                                {reviewProduct.reseller && (
                                    <div className="p-4 bg-bg-secondary rounded-2xl border border-border-light">
                                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2">Submitted By</h3>
                                        <p className="font-medium text-text-primary">{reviewProduct.reseller.business_name}</p>
                                        <p className="text-[10px] text-text-muted font-light italic">{reviewProduct.reseller.contact_email}</p>
                                    </div>
                                )}
                            </div>

                            <div className="mt-10 flex gap-4">
                                <button
                                    onClick={() => handleReject(reviewProduct.id)}
                                    className="flex-1 py-4 border border-red-200 text-red-600 hover:bg-red-50 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all active:scale-95"
                                >
                                    Reject Submission
                                </button>
                                <button
                                    onClick={() => handleApprove(reviewProduct.id)}
                                    className="flex-1 py-4 bg-emerald-600 text-white hover:bg-emerald-700 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-lg active:scale-95"
                                >
                                    Approve Product
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit/Add Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                        <div className="p-8 border-b border-border-light flex items-center justify-between">
                            <h3 className="font-display text-xl font-medium text-text-primary">
                                {editingProduct ? 'Edit Product' : 'Add New Product'}
                            </h3>
                            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-bg-secondary rounded-xl transition-colors">
                                <X size={20} className="text-text-muted" />
                            </button>
                        </div>
                        <div className="p-8 space-y-6">
                            {/* Image Upload section */}
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3 block">Product Image</label>
                                <div className="flex gap-6 items-start">
                                    <div className="w-32 h-32 bg-bg-secondary rounded-2xl overflow-hidden border border-border-light flex-shrink-0 relative group">
                                        <img
                                            src={form.image_file || api.getMediaUrl(form.primary_image) || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400'}
                                            className="w-full h-full object-cover"
                                            alt="Preview"
                                        />
                                        <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold uppercase cursor-pointer">
                                            Change
                                            <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                        </label>
                                    </div>
                                    <div className="flex-1 space-y-3">
                                        <p className="text-xs text-text-secondary font-light">Recommended size: 1000x1000px. JPG, PNG supported.</p>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-3 border border-border-light rounded-xl text-[10px] font-mono outline-none focus:border-jaipur-gold/50 transition-all bg-bg-secondary/30"
                                            value={form.primary_image}
                                            onChange={e => setForm({ ...form, primary_image: e.target.value })}
                                            placeholder="Or enter image URL..."
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 block ml-1">Product Name *</label>
                                <input
                                    type="text"
                                    className="w-full px-5 py-4 bg-bg-secondary/50 border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/50 transition-all font-light"
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    placeholder="e.g. Kundan Necklace Set"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 block ml-1">Description</label>
                                <textarea
                                    className="w-full px-5 py-4 bg-bg-secondary/50 border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/50 transition-all resize-none font-light"
                                    rows={3}
                                    value={form.description}
                                    onChange={e => setForm({ ...form, description: e.target.value })}
                                    placeholder="Describe the product aesthetics, materials and details..."
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 block ml-1">Manufacturer (Optional)</label>
                                <select
                                    className="w-full px-5 py-4 bg-bg-secondary/50 border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/50 transition-all font-light"
                                    value={form.manufacturer_id}
                                    onChange={e => setForm({ ...form, manufacturer_id: e.target.value })}
                                >
                                    <option value="">Select Manufacturer</option>
                                    {manufacturers.map(m => (
                                        <option key={m.id} value={m.id}>{m.company_name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 block ml-1">Base Price (₹)</label>
                                    <input
                                        type="number"
                                        className="w-full px-5 py-4 bg-bg-secondary/50 border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/50 transition-all"
                                        value={form.base_price}
                                        onChange={e => setForm({ ...form, base_price: parseFloat(e.target.value) || 0 })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 block ml-1">Stock Quantity</label>
                                    <input
                                        type="number"
                                        className="w-full px-5 py-4 bg-bg-secondary/50 border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/50 transition-all"
                                        value={form.stock_quantity}
                                        onChange={e => setForm({ ...form, stock_quantity: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 block ml-1">Category</label>
                                    <input
                                        type="text"
                                        className="w-full px-5 py-4 bg-bg-secondary/50 border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/50 transition-all font-light"
                                        value={form.category}
                                        onChange={e => setForm({ ...form, category: e.target.value })}
                                        placeholder="e.g. Necklaces"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2 block ml-1">Material</label>
                                    <input
                                        type="text"
                                        className="w-full px-5 py-4 bg-bg-secondary/50 border border-border-light rounded-2xl text-sm outline-none focus:border-jaipur-gold/50 transition-all font-light"
                                        value={form.material}
                                        onChange={e => setForm({ ...form, material: e.target.value })}
                                        placeholder="e.g. Gold"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3 py-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={form.is_active}
                                    onChange={e => setForm({ ...form, is_active: e.target.checked })}
                                    className="w-5 h-5 accent-jaipur-gold cursor-pointer"
                                />
                                <label htmlFor="is_active" className="text-xs font-bold uppercase tracking-widest text-text-secondary cursor-pointer">Active (visible in catalog)</label>
                            </div>
                        </div>
                        <div className="p-8 pt-0 flex gap-4">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 px-6 py-4 border border-border-light rounded-2xl text-xs font-bold uppercase tracking-widest text-text-secondary hover:bg-bg-secondary transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-jaipur-burgundy text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-jaipur-burgundy/90 transition-all shadow-lg shadow-jaipur-burgundy/20 disabled:opacity-50 active:scale-95"
                            >
                                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                                {editingProduct ? 'Update Product' : 'Create Product'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
