'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Search, Plus, Check, AlertCircle, ShoppingBag, ExternalLink, X, Camera,
    Eye, EyeOff, ArrowUpDown, Filter, Package, Clock, CheckCircle, XCircle, Store
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import api from '@/lib/api';
import type { Product, MyProduct } from '@/lib/types/dashboard';

type TabType = 'catalog' | 'my-store' | 'own-inventory';

export default function ProductsPage() {
    const { reseller } = useAuth();
    const [activeTab, setActiveTab] = useState<TabType>('catalog');
    const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);
    const [myProducts, setMyProducts] = useState<MyProduct[]>([]);
    const [ownInventory, setOwnInventory] = useState<any[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sourceFilter, setSourceFilter] = useState<string>('');
    const [addingProduct, setAddingProduct] = useState<number | null>(null);
    const [priceInput, setPriceInput] = useState<{ [key: number]: string }>({});
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const [togglingId, setTogglingId] = useState<number | null>(null);

    useEffect(() => {
        loadData();
    }, [activeTab, categoryFilter, sourceFilter]);

    const loadData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'catalog') {
                const [products, cats] = await Promise.all([
                    api.getCatalog({ category: categoryFilter, search }),
                    api.getCategories(),
                ]);
                const productList = Array.isArray(products) ? products : (products as any).items || [];
                setCatalogProducts(productList as Product[]);
                setCategories(cats);
            } else if (activeTab === 'my-store') {
                const myProductsResponse = await api.getMyProducts({ search });
                const myProductList = Array.isArray(myProductsResponse) ? myProductsResponse : (myProductsResponse as any).items || [];
                setMyProducts(myProductList as MyProduct[]);
            } else if (activeTab === 'own-inventory') {
                const data = await api.getMyOwnInventory({ search, status: sourceFilter || undefined }) as any;
                setOwnInventory(data.items || []);
            }
        } catch (err) {
            console.error('Failed to load products:', err);
        } finally {
            setLoading(false);
        }
    };

    // Also load my-products for catalog tab to show "Added" badge
    const [addedProductIds, setAddedProductIds] = useState<Set<number>>(new Set());
    useEffect(() => {
        if (activeTab === 'catalog') {
            api.getMyProducts({ search: '' }).then(res => {
                const items = Array.isArray(res) ? res : (res as any).items || [];
                setAddedProductIds(new Set(items.map((mp: any) => mp.product_id)));
            }).catch(() => { });
        }
    }, [activeTab]);

    const isProductAdded = (productId: number) => addedProductIds.has(productId);

    const handleAddProduct = async (product: Product) => {
        const priceStr = priceInput[product.id];
        const price = parseFloat(priceStr);

        if (!priceStr || isNaN(price)) {
            setMessage({ type: 'error', text: 'Please enter a valid price' });
            return;
        }

        if (price < product.base_price) {
            setMessage({ type: 'error', text: `Price must be at least ₹${product.base_price}` });
            return;
        }

        setAddingProduct(product.id);
        try {
            await api.addProduct(product.id, price);
            setMessage({ type: 'success', text: 'Product added to your store!' });
            setPriceInput({ ...priceInput, [product.id]: '' });
            setAddedProductIds(prev => new Set([...Array.from(prev), product.id]));
            setTimeout(() => loadData(), 500);
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to add product' });
        } finally {
            setAddingProduct(null);
        }
    };

    const handleRemoveProduct = async (resellerProductId: number) => {
        try {
            await api.removeMyProduct(resellerProductId);
            setMessage({ type: 'success', text: 'Product removed from your store' });
            loadData();
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to remove product' });
        }
    };

    const handleToggleMarketplace = async (productId: number) => {
        setTogglingId(productId);
        try {
            const result = await api.toggleMarketplaceVisibility(productId) as any;
            setMessage({ type: 'success', text: result.message || 'Visibility updated' });
            loadData();
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message || 'Failed to toggle visibility' });
        } finally {
            setTogglingId(null);
        }
    };

    const getApprovalBadge = (status: string) => {
        switch (status) {
            case 'pending':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-amber-200">
                        <Clock size={10} /> Pending Admin Approval
                    </span>
                );
            case 'approved':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-emerald-200">
                        <CheckCircle size={10} /> Approved
                    </span>
                );
            case 'rejected':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-widest rounded-full border border-red-200">
                        <XCircle size={10} /> Rejected
                    </span>
                );
            default:
                return null;
        }
    };

    // Clear message after 4s
    useEffect(() => {
        if (message) {
            const t = setTimeout(() => setMessage(null), 4000);
            return () => clearTimeout(t);
        }
    }, [message]);

    return (
        <DashboardLayout currentPage="products">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-border-light px-6 lg:px-10 py-5">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-display font-medium text-text-primary tracking-tight">Products</h1>
                        <p className="text-xs text-text-muted font-light uppercase tracking-widest mt-1">Manage your boutique catalog</p>
                    </div>
                    <Link
                        href="/dashboard/inventory/add"
                        className="flex items-center gap-2 px-5 py-2.5 bg-jaipur-burgundy text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-jaipur-burgundy/90 transition-all shadow-sm active:scale-95 flex-shrink-0"
                    >
                        <Camera size={14} />
                        Add Own Inventory
                    </Link>
                </div>
            </header>

            <div className="p-6 lg:p-10 relative z-10 max-w-7xl mx-auto">
                {/* Message */}
                {message && (
                    <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${message.type === 'success'
                        ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600'
                        : 'bg-red-500/10 border border-red-500/20 text-red-600'
                        }`}>
                        {message.type === 'success' ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        {message.text}
                        <button onClick={() => setMessage(null)} className="ml-auto">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {/* Tabs */}
                <div className="flex gap-3 mb-8 flex-wrap">
                    <button
                        onClick={() => { setActiveTab('catalog'); setSearch(''); setSourceFilter(''); }}
                        className={`px-6 py-3 rounded-full font-display font-bold text-xs uppercase tracking-widest transition-all ${activeTab === 'catalog'
                            ? 'bg-jaipur-burgundy text-white shadow-lg shadow-jaipur-burgundy/20'
                            : 'bg-white text-text-muted hover:bg-white/80 border border-border-light'
                            }`}
                    >
                        <Package size={14} className="inline mr-2 -mt-0.5" />
                        Catalog
                    </button>
                    <button
                        onClick={() => { setActiveTab('my-store'); setSearch(''); setSourceFilter(''); }}
                        className={`px-6 py-3 rounded-full font-display font-bold text-xs uppercase tracking-widest transition-all ${activeTab === 'my-store'
                            ? 'bg-jaipur-burgundy text-white shadow-lg shadow-jaipur-burgundy/20'
                            : 'bg-white text-text-muted hover:bg-white/80 border border-border-light'
                            }`}
                    >
                        <Store size={14} className="inline mr-2 -mt-0.5" />
                        My Store Products
                        {myProducts.length > 0 && activeTab !== 'my-store' && (
                            <span className="ml-2 w-5 h-5 inline-flex items-center justify-center bg-jaipur-gold/20 text-jaipur-burgundy rounded-full text-[9px] font-bold">{myProducts.length}</span>
                        )}
                    </button>
                    <button
                        onClick={() => { setActiveTab('own-inventory'); setSearch(''); setSourceFilter(''); }}
                        className={`px-6 py-3 rounded-full font-display font-bold text-xs uppercase tracking-widest transition-all ${activeTab === 'own-inventory'
                            ? 'bg-jaipur-burgundy text-white shadow-lg shadow-jaipur-burgundy/20'
                            : 'bg-white text-text-muted hover:bg-white/80 border border-border-light'
                            }`}
                    >
                        <Camera size={14} className="inline mr-2 -mt-0.5" />
                        Own Inventory
                    </button>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4 mb-8">
                    <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && loadData()}
                            placeholder="Search products..."
                            className="w-full h-[50px] pl-11 pr-4 rounded-2xl bg-white border border-border-light text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                        />
                    </div>
                    {activeTab === 'catalog' && (
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="h-[50px] px-4 rounded-2xl bg-white border border-border-light text-sm outline-none focus:border-jaipur-gold/30 transition-all min-w-[180px] font-light"
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    )}
                    {activeTab === 'own-inventory' && (
                        <select
                            value={sourceFilter}
                            onChange={(e) => setSourceFilter(e.target.value)}
                            className="h-[50px] px-4 rounded-2xl bg-white border border-border-light text-sm outline-none focus:border-jaipur-gold/30 transition-all min-w-[180px] font-light"
                        >
                            <option value="">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    )}
                </div>

                {/* Products Grid */}
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="w-8 h-8 border-[3px] border-jaipur-gold/20 border-t-jaipur-gold rounded-full animate-spin" />
                    </div>
                ) : activeTab === 'own-inventory' ? (
                    /* ==================== OWN INVENTORY TAB ==================== */
                    ownInventory.length === 0 ? (
                        <div className="bg-white rounded-[2rem] border border-border-light p-16 text-center">
                            <div className="w-20 h-20 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                                <Camera className="w-8 h-8 text-text-muted" />
                            </div>
                            <h3 className="text-xl font-display font-medium text-text-primary mb-2">No inventory uploaded</h3>
                            <p className="text-text-secondary mb-8 font-light">Upload your own jewelry products using AI-powered analysis.</p>
                            <Link
                                href="/dashboard/inventory/add"
                                className="inline-flex items-center gap-2 px-8 py-3 bg-jaipur-burgundy text-white rounded-full font-bold uppercase tracking-widest text-xs hover:shadow-lg transition-all"
                            >
                                <Camera size={14} /> Upload Product
                            </Link>
                        </div>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {ownInventory.map((item) => (
                                <div key={item.id} className="bg-white rounded-[2rem] border border-border-light p-4 hover:shadow-xl hover:border-jaipur-gold/20 transition-all duration-300 group">
                                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-bg-secondary">
                                        <img
                                            src={api.getMediaUrl(item.primary_image)}
                                            alt={item.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        {/* Status overlay for pending/rejected */}
                                        {item.approval_status === 'rejected' && (
                                            <div className="absolute top-3 right-3">
                                                <span className="bg-red-500 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg">
                                                    Rejected
                                                </span>
                                            </div>
                                        )}
                                        {item.approval_status === 'approved' && (
                                            <div className="absolute top-3 right-3">
                                                <span className="bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1">
                                                    <CheckCircle size={10} /> Approved
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <h3 className="font-display font-medium text-lg text-text-primary mb-1 line-clamp-1">{item.name}</h3>
                                    <p className="text-[10px] text-jaipur-gold font-bold uppercase tracking-widest mb-2">{item.category}</p>

                                    <div className="mb-3">
                                        {getApprovalBadge(item.approval_status)}
                                    </div>

                                    {/* Rejection reason */}
                                    {item.approval_status === 'rejected' && item.rejection_reason && (
                                        <div className="mb-3 p-2.5 bg-red-50 rounded-xl border border-red-100">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-red-500 mb-1">Rejection Reason</p>
                                            <p className="text-xs text-red-700 font-light">{item.rejection_reason}</p>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between mb-4 px-1">
                                        <span className="text-xs text-text-secondary">Base Price</span>
                                        <span className="text-sm font-bold text-text-primary">₹{(item.base_price || 0).toLocaleString()}</span>
                                    </div>

                                    {/* Marketplace Toggle (only for approved) */}
                                    {item.approval_status === 'approved' && (
                                        <button
                                            onClick={() => handleToggleMarketplace(item.id)}
                                            disabled={togglingId === item.id}
                                            className={`w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${item.show_in_marketplace
                                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                                : 'bg-bg-secondary text-text-muted border border-border-light hover:bg-bg-accent'
                                                } ${togglingId === item.id ? 'opacity-50' : ''}`}
                                        >
                                            {togglingId === item.id ? (
                                                <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                                            ) : item.show_in_marketplace ? (
                                                <><Eye size={14} /> Visible in Marketplace</>
                                            ) : (
                                                <><EyeOff size={14} /> Add to Marketplace</>
                                            )}
                                        </button>
                                    )}

                                </div>
                            ))}
                        </div>
                    )
                ) : activeTab === 'my-store' ? (
                    /* ==================== MY STORE PRODUCTS TAB ==================== */
                    myProducts.length === 0 ? (
                        <div className="bg-white rounded-[2rem] border border-border-light p-16 text-center">
                            <div className="w-20 h-20 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                                <ShoppingBag className="w-8 h-8 text-text-muted" />
                            </div>
                            <h3 className="text-xl font-display font-medium text-text-primary mb-2">No store products yet</h3>
                            <p className="text-text-secondary mb-8 font-light">Use the "Catalog" tab to add products, or upload your own inventory.</p>
                            <div className="flex gap-3 justify-center">
                                <button onClick={() => setActiveTab('catalog')} className="px-8 py-3 bg-jaipur-burgundy text-white rounded-full font-bold uppercase tracking-widest text-xs hover:shadow-lg transition-all">
                                    Browse Catalog
                                </button>
                                <Link href="/dashboard/inventory/add" className="px-8 py-3 bg-white border border-border-light text-text-primary rounded-full font-bold uppercase tracking-widest text-xs hover:shadow-lg transition-all">
                                    Upload Own
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {myProducts.map((item) => (
                                <div key={item.id} className="bg-white rounded-[2rem] border border-border-light p-4 hover:shadow-xl hover:border-jaipur-gold/20 transition-all duration-300 group">
                                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-bg-secondary">
                                        <img
                                            src={api.getMediaUrl(item.product.primary_image)}
                                            alt={item.product.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        {/* Source badge */}
                                        <div className="absolute top-3 left-3">
                                            <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg ${(item.product as any)?.source === 'reseller_upload'
                                                ? 'bg-amber-500 text-white'
                                                : 'bg-white/90 text-text-muted backdrop-blur-sm'
                                                }`}>
                                                {(item.product as any)?.source === 'reseller_upload' ? 'Own Upload' : 'From Catalog'}
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="font-display font-medium text-lg text-text-primary mb-1 line-clamp-1">{item.product.name}</h3>
                                    <p className="text-[10px] text-jaipur-gold font-bold uppercase tracking-widest mb-4">{item.product.category}</p>

                                    <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-bg-secondary rounded-xl">
                                        <div>
                                            <p className="text-[10px] text-text-muted uppercase tracking-wider mb-0.5">Price</p>
                                            <p className="text-base font-bold text-text-primary">₹{item.retail_price.toLocaleString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-text-muted uppercase tracking-wider mb-0.5">Profit</p>
                                            <p className="text-sm font-medium text-emerald-600">
                                                ₹{item.margin.toFixed(0)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <a
                                            href={`/store/${reseller?.slug}/product/${item.product.slug}`}
                                            target="_blank"
                                            className="flex-1 py-2.5 rounded-xl border border-border-light text-text-muted hover:bg-bg-secondary hover:text-text-primary transition-colors flex items-center justify-center"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                        <button
                                            onClick={() => handleRemoveProduct(item.id)}
                                            className="flex-1 py-2.5 rounded-xl border border-red-100 text-red-400 hover:bg-red-50 hover:border-red-200 transition-colors text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                ) : (
                    /* ==================== CATALOG TAB ==================== */
                    catalogProducts.length === 0 ? (
                        <div className="bg-white rounded-[2rem] border border-border-light p-16 text-center">
                            <div className="w-20 h-20 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                                <Package className="w-8 h-8 text-text-muted" />
                            </div>
                            <h3 className="text-xl font-display font-medium text-text-primary mb-2">Catalog is empty</h3>
                            <p className="text-text-secondary font-light">No products available in the platform catalog yet.</p>
                        </div>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {catalogProducts.map((product) => {
                                const isAdded = isProductAdded(product.id);
                                return (
                                    <div key={product.id} className="bg-white rounded-[2rem] border border-border-light p-4 hover:shadow-xl hover:border-jaipur-gold/20 transition-all duration-300 group">
                                        <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-bg-secondary">
                                            <img
                                                src={api.getMediaUrl(product.primary_image)}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            {/* Source tag */}
                                            {(product as any).source && (product as any).source !== 'manufacturer' && (
                                                <div className="absolute top-3 left-3">
                                                    <span className="bg-amber-500 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg">
                                                        Partner Store
                                                    </span>
                                                </div>
                                            )}
                                            {isAdded && (
                                                <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[10px] font-medium uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                                                    <Check size={10} strokeWidth={3} /> Added
                                                </div>
                                            )}
                                        </div>
                                        <h3 className="font-display font-medium text-lg text-text-primary mb-1 line-clamp-1">{product.name}</h3>
                                        <p className="text-[10px] text-jaipur-gold font-bold uppercase tracking-widest mb-4">{product.category}</p>

                                        <div className="flex items-center justify-between mb-4 px-1">
                                            <span className="text-xs text-text-secondary">Base Price</span>
                                            <span className="text-sm font-bold text-text-primary">₹{product.base_price.toLocaleString()}</span>
                                        </div>

                                        <div className="space-y-3">
                                            {isAdded ? (
                                                <div className="h-10 flex items-center justify-center text-xs font-medium text-text-muted italic">
                                                    Available in your store
                                                </div>
                                            ) : (
                                                <>
                                                    <input
                                                        type="number"
                                                        placeholder={`Set Price (Min ₹${product.base_price})`}
                                                        value={priceInput[product.id] || ''}
                                                        onChange={(e) => setPriceInput({ ...priceInput, [product.id]: e.target.value })}
                                                        className="w-full h-10 px-4 rounded-xl border border-border-light bg-bg-secondary text-sm outline-none focus:border-jaipur-gold/30 transition-all font-light"
                                                    />
                                                    <button
                                                        onClick={() => handleAddProduct(product)}
                                                        disabled={addingProduct === product.id}
                                                        className="w-full py-2.5 rounded-xl bg-jaipur-burgundy text-white transition-colors text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-black/5"
                                                    >
                                                        {addingProduct === product.id ? (
                                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                        ) : (
                                                            <>
                                                                <Plus className="w-4 h-4" />
                                                                Add to Store
                                                            </>
                                                        )}
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )
                )}
            </div>
        </DashboardLayout>
    );
}
