'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Upload, Sparkles, AlertCircle, CheckCircle,
    Loader2, ArrowLeft, ArrowRight, X, Camera,
    Package, DollarSign, Tag, Info
} from 'lucide-react';
import api from '@/lib/api';

type Step = 'upload' | 'analyzing' | 'fill' | 'submit' | 'done';

interface AiResult {
    name?: string;
    description?: string;
    category?: string;
    material?: string;
    gemstone?: string;
    style?: string;
    color?: string;
}

export default function AddInventoryPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [step, setStep] = useState<Step>('upload');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [aiResult, setAiResult] = useState<AiResult>({});
    const [aiError, setAiError] = useState('');
    const [isDragging, setIsDragging] = useState(false);

    // Form state
    const [form, setForm] = useState({
        name: '',
        description: '',
        category: '',
        material: '',
        gemstone: '',
        style: '',
        retail_price: '',
        stock_quantity: '1',
        primary_image: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const handleImageSelect = (file: File) => {
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }
        setImageFile(file);
        const reader = new FileReader();
        reader.onload = (e) => setImagePreview(e.target?.result as string);
        reader.readAsDataURL(file);
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleImageSelect(file);
    }, []);

    const handleAnalyze = async () => {
        if (!imageFile) return;
        setStep('analyzing');
        setAiError('');

        try {
            const formData = new FormData();
            formData.append('file', imageFile);

            const result: AiResult = await api.analyzeProduct(formData) as any;
            setAiResult(result);
            setForm(prev => ({
                ...prev,
                name: result.name || '',
                description: result.description || '',
                category: result.category || '',
                material: result.material || '',
                gemstone: result.gemstone || '',
                style: result.style || '',
            }));
            setStep('fill');
        } catch (err: any) {
            setAiError(err.message || 'AI analysis failed');
            setStep('fill'); // Fall back to manual entry
        }
    };

    const handleSubmit = async () => {
        if (!form.name || !form.retail_price) {
            setSubmitError('Product name and price are required.');
            return;
        }
        setSubmitting(true);
        setSubmitError('');

        try {
            // Submit as reseller's own inventory (pending approval)
            await api.createMyInventory({
                ...form,
                retail_price: parseFloat(form.retail_price),
                stock_quantity: parseInt(form.stock_quantity),
                source: 'reseller_upload',
                approval_status: 'pending',
                base_price: parseFloat(form.retail_price) * 0.8, // 80% is base, 20% is markup
                sku: `RES-${Date.now()}`,
                primary_image: imagePreview || '',
                ai_metadata: aiResult,
            });
            setStep('done');
        } catch (err: any) {
            setSubmitError(err.message || 'Failed to submit product');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Header */}
            <div className="bg-white border-b border-border-light px-6 py-4 flex items-center gap-4">
                <Link href="/dashboard/products" className="p-2 hover:bg-bg-secondary rounded-xl transition-colors">
                    <ArrowLeft size={20} className="text-text-muted" />
                </Link>
                <div>
                    <h1 className="font-display text-xl font-medium text-text-primary">Add Own Inventory</h1>
                    <p className="text-xs text-text-muted font-light">Upload your product with AI-powered auto-fill</p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-10">

                {/* Step indicator */}
                <div className="flex items-center gap-3 mb-10">
                    {[
                        { key: 'upload', label: 'Upload Photo' },
                        { key: 'fill', label: 'Product Details' },
                        { key: 'done', label: 'Submitted' },
                    ].map((s, i) => {
                        const isActive = step === s.key || (step === 'analyzing' && s.key === 'fill');
                        const isDone =
                            (s.key === 'upload' && ['analyzing', 'fill', 'submit', 'done'].includes(step)) ||
                            (s.key === 'fill' && step === 'done');
                        return (
                            <div key={s.key} className="flex items-center gap-3 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all ${isDone ? 'bg-emerald-500 text-white' :
                                    isActive ? 'bg-jaipur-burgundy text-white' :
                                        'bg-bg-secondary text-text-muted'
                                    }`}>
                                    {isDone ? <CheckCircle size={16} /> : i + 1}
                                </div>
                                <span className={`text-xs font-medium ${isActive ? 'text-text-primary' : 'text-text-muted'}`}>{s.label}</span>
                                {i < 2 && <div className="flex-1 h-px bg-border-light" />}
                            </div>
                        );
                    })}
                </div>

                {/* STEP 1: Upload */}
                {step === 'upload' && (
                    <div className="bg-white rounded-[2.5rem] border border-border-light shadow-sm p-8">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-jaipur-burgundy/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Camera className="w-8 h-8 text-jaipur-burgundy" />
                            </div>
                            <h2 className="font-display text-2xl font-medium text-text-primary mb-2">Upload Jewelry Photo</h2>
                            <p className="text-text-secondary font-light text-sm">Our AI will analyze your image and fill in product details automatically</p>
                        </div>

                        <div
                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className={`border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all ${isDragging ? 'border-jaipur-gold bg-jaipur-gold/5 scale-[1.01]' :
                                imagePreview ? 'border-emerald-300 bg-emerald-50/30' :
                                    'border-border-light hover:border-jaipur-gold/50 hover:bg-bg-secondary/50'
                                }`}
                        >
                            {imagePreview ? (
                                <div className="relative inline-block">
                                    <img src={imagePreview} className="w-48 h-48 object-cover rounded-2xl mx-auto shadow-md" alt="Preview" />
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setImagePreview(null); setImageFile(null); }}
                                        className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600"
                                    >
                                        <X size={14} />
                                    </button>
                                    <p className="text-emerald-600 text-sm font-medium mt-4">✓ {imageFile?.name}</p>
                                </div>
                            ) : (
                                <>
                                    <Upload className="w-12 h-12 mx-auto text-text-muted mb-4" />
                                    <p className="text-text-primary font-medium mb-1">Drop your jewelry photo here</p>
                                    <p className="text-text-muted text-sm font-light">or click to browse — JPG, PNG, WEBP supported</p>
                                </>
                            )}
                        </div>
                        <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={(e) => e.target.files?.[0] && handleImageSelect(e.target.files[0])} />

                        {imagePreview && (
                            <button
                                onClick={handleAnalyze}
                                className="w-full mt-6 py-4 bg-jaipur-burgundy text-white rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-jaipur-burgundy/90 transition-all shadow-xl active:scale-[0.98]"
                            >
                                <Sparkles size={18} />
                                Analyze with AI
                            </button>
                        )}

                        <div className="mt-6 p-4 bg-jaipur-gold/5 rounded-2xl flex gap-3">
                            <Info size={16} className="text-jaipur-gold flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-text-secondary font-light leading-relaxed">
                                AI analysis uses Google Gemini. You have a limit of <strong>10 uses/day</strong>.
                                If the limit is reached, you can fill details manually.
                                Your product will be submitted for admin approval before going live.
                            </p>
                        </div>
                    </div>
                )}

                {/* STEP: Analyzing */}
                {step === 'analyzing' && (
                    <div className="bg-white rounded-[2.5rem] border border-border-light shadow-sm p-12 text-center">
                        <div className="relative w-24 h-24 mx-auto mb-8">
                            {imagePreview && <img src={imagePreview} className="w-24 h-24 rounded-2xl object-cover" alt="" />}
                            <div className="absolute inset-0 flex items-center justify-center bg-white/60 rounded-2xl backdrop-blur-sm">
                                <Loader2 className="w-8 h-8 text-jaipur-burgundy animate-spin" />
                            </div>
                        </div>
                        <h2 className="font-display text-2xl font-medium text-text-primary mb-2">Analyzing your jewelry...</h2>
                        <p className="text-text-secondary font-light text-sm">Gemini AI is examining the material, style, and gemstones</p>
                        <div className="mt-6 flex gap-2 justify-center">
                            {['Material', 'Style', 'Gemstones', 'Description'].map((t, i) => (
                                <span key={t} className={`px-3 py-1 rounded-full text-xs font-medium bg-jaipur-gold/10 text-jaipur-burgundy animate-pulse`} style={{ animationDelay: `${i * 0.2}s` }}>{t}</span>
                            ))}
                        </div>
                    </div>
                )}

                {/* STEP: Fill Details */}
                {step === 'fill' && (
                    <div className="space-y-6">
                        {aiError ? (
                            <div className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                                <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-amber-800">AI Analysis Unavailable</p>
                                    <p className="text-xs text-amber-700 mt-0.5">{aiError}. Please fill in the details manually below.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
                                <CheckCircle size={18} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-emerald-800">AI Auto-filled details</p>
                                    <p className="text-xs text-emerald-700 mt-0.5">Review the fields below and adjust if needed before submitting.</p>
                                </div>
                            </div>
                        )}

                        <div className="bg-white rounded-[2.5rem] border border-border-light shadow-sm p-8">
                            {/* Image preview strip */}
                            {imagePreview && (
                                <div className="flex items-center gap-4 mb-8 p-4 bg-bg-secondary rounded-2xl">
                                    <img src={imagePreview} className="w-20 h-20 object-cover rounded-xl" alt="" />
                                    <div>
                                        <p className="font-medium text-text-primary text-sm">{imageFile?.name}</p>
                                        <p className="text-xs text-text-muted mt-1">This image will be submitted with your product</p>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Product Name *</label>
                                    <input
                                        type="text"
                                        value={form.name}
                                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                                        placeholder="e.g. Royal Kundan Choker Necklace"
                                        className="w-full px-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Description</label>
                                    <textarea
                                        value={form.description}
                                        onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                                        rows={3}
                                        placeholder="A beautiful piece for special occasions..."
                                        className="w-full px-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors resize-none"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Category</label>
                                        <select
                                            value={form.category}
                                            onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                                            className="w-full px-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors bg-white"
                                        >
                                            <option value="">Select...</option>
                                            {['Necklace', 'Earrings', 'Ring', 'Bangle', 'Bracelet', 'Pendant', 'Anklet', 'Maang Tikka'].map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Material</label>
                                        <input
                                            type="text"
                                            value={form.material}
                                            onChange={e => setForm(p => ({ ...p, material: e.target.value }))}
                                            placeholder="e.g. Gold Plated, Sterling Silver"
                                            className="w-full px-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Gemstone</label>
                                        <input
                                            type="text"
                                            value={form.gemstone}
                                            onChange={e => setForm(p => ({ ...p, gemstone: e.target.value }))}
                                            placeholder="e.g. Ruby, Diamond, None"
                                            className="w-full px-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Style</label>
                                        <input
                                            type="text"
                                            value={form.style}
                                            onChange={e => setForm(p => ({ ...p, style: e.target.value }))}
                                            placeholder="e.g. Traditional, Modern"
                                            className="w-full px-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="border-t border-border-light pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Your Selling Price (₹) *</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-medium">₹</span>
                                            <input
                                                type="number"
                                                value={form.retail_price}
                                                onChange={e => setForm(p => ({ ...p, retail_price: e.target.value }))}
                                                placeholder="0"
                                                className="w-full pl-8 pr-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Stock Quantity</label>
                                        <input
                                            type="number"
                                            value={form.stock_quantity}
                                            onChange={e => setForm(p => ({ ...p, stock_quantity: e.target.value }))}
                                            placeholder="1"
                                            min={1}
                                            className="w-full px-4 py-3 border border-border-light rounded-xl text-sm focus:outline-none focus:border-jaipur-gold/50 transition-colors"
                                        />
                                    </div>
                                </div>

                                {submitError && (
                                    <div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl">
                                        <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-red-700">{submitError}</p>
                                    </div>
                                )}

                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                    className="w-full py-4 bg-jaipur-burgundy text-white rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-jaipur-burgundy/90 transition-all shadow-xl active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {submitting ? <Loader2 size={18} className="animate-spin" /> : <Package size={18} />}
                                    {submitting ? 'Submitting...' : 'Submit for Approval'}
                                </button>

                                <p className="text-center text-xs text-text-muted font-light">
                                    Your product will be reviewed by an admin before appearing on your store.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP: Done */}
                {step === 'done' && (
                    <div className="bg-white rounded-[2.5rem] border border-border-light shadow-sm p-12 text-center">
                        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-emerald-500" />
                        </div>
                        <h2 className="font-display text-2xl font-medium text-text-primary mb-2">Product Submitted!</h2>
                        <p className="text-text-secondary font-light text-sm mb-2">Your product is now pending admin approval.</p>
                        <p className="text-text-secondary font-light text-xs mb-10">You'll be notified once it's approved and live on your store.</p>

                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => { setStep('upload'); setImageFile(null); setImagePreview(null); setForm({ name: '', description: '', category: '', material: '', gemstone: '', style: '', retail_price: '', stock_quantity: '1', primary_image: '' }); setAiResult({}); setAiError(''); }}
                                className="px-6 py-3 border border-border-light rounded-xl text-sm font-bold uppercase tracking-widest text-text-muted hover:bg-bg-secondary transition-colors"
                            >
                                Add Another
                            </button>
                            <Link href="/dashboard/products" className="px-6 py-3 bg-jaipur-burgundy text-white rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-jaipur-burgundy/90 transition-colors">
                                Go to Products
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
