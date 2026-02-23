'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ShoppingBag, CheckCircle2 } from 'lucide-react';
import api from '@/lib/api';
import { useCartStore } from '@/lib/store';
import { useStorefront } from '@/lib/contexts/StorefrontContext';
import { getThemeStyles } from '@/lib/theme-utils';

export default function ProductDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;
    const productSlug = params.productSlug as string;

    const { store, primaryColor, theme } = useStorefront();
    const { addItem } = useCartStore();
    const styles = getThemeStyles(theme);

    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeImage, setActiveImage] = useState<string | null>(null);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    useEffect(() => {
        loadProduct();
    }, [slug, productSlug]);

    const loadProduct = async () => {
        try {
            setLoading(true);
            const data = await api.getStorefrontProduct(slug, productSlug) as any;
            setProduct(data);
            setActiveImage(data.primary_image);
        } catch (err: any) {
            setError(err.message || 'Failed to load product');
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        if (!product) return;

        addItem({
            product_id: product.id,
            reseller_product_id: product.reseller_product_id,
            name: product.name,
            price: product.price,
            image: product.primary_image
        });

        setToastMessage(`${product.name} added to cart`);
        setTimeout(() => setToastMessage(null), 3000);
    };

    if (loading) {
        return (
            <div className={`min-h-[60vh] flex items-center justify-center bg-[#FDFCFB]`}>
                <div className="w-10 h-10 border-4 rounded-full border-t-transparent animate-spin" style={{ borderColor: `${primaryColor} transparent transparent transparent` }} />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className={`min-h-[60vh] flex flex-col items-center justify-center bg-[#FDFCFB]`}>
                <h1 className="text-2xl font-display mb-4">Product Not Found</h1>
                <button
                    onClick={() => router.push(`/store/${slug}`)}
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold uppercase tracking-widest text-xs transition-opacity hover:opacity-90"
                    style={{ backgroundColor: primaryColor }}
                >
                    <ArrowLeft size={16} /> Return to Store
                </button>
            </div>
        );
    }

    const allImages = [product.primary_image, ...(product.images || [])].filter(Boolean);

    return (
        <div className={`min-h-screen pt-24 pb-20 px-6 lg:px-10 bg-[#FDFCFB]`}>
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => router.push(`/store/${slug}`)}
                    className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest mb-8 hover:opacity-70 transition-opacity"
                    style={{ color: primaryColor }}
                >
                    <ArrowLeft size={16} /> Back to Catalog
                </button>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className={`aspect-[4/5] rounded-3xl overflow-hidden bg-black/5`}>
                            {activeImage && (
                                <img
                                    src={api.getMediaUrl(activeImage)}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>
                        {allImages.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                                {allImages.map((img: string, idx: number) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(img)}
                                        className={`w-20 h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-amber-500' : 'border-transparent opacity-70 hover:opacity-100'
                                            }`}
                                    >
                                        <img src={api.getMediaUrl(img)} alt="Thumbnail" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col justify-center">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: primaryColor }}>
                            {product.category || 'Jewelry'}
                        </span>

                        <h1 className={`text-4xl lg:text-5xl ${styles.fontDisplay} mb-6 text-neutral-900`}>
                            {product.name}
                        </h1>

                        <div className="text-2xl font-medium text-neutral-900 mb-8">
                            ₹{product.price?.toLocaleString()}
                            {product.compare_at_price && (
                                <span className="ml-3 text-lg text-neutral-400 line-through">
                                    ₹{product.compare_at_price.toLocaleString()}
                                </span>
                            )}
                        </div>

                        <div className="prose prose-sm text-neutral-600 mb-10 leading-relaxed font-light">
                            {product.description || product.short_description || "An exquisite piece crafted with care and elegance."}
                        </div>

                        <div className="space-y-6">
                            <button
                                onClick={handleAddToCart}
                                className={`w-full flex items-center justify-center gap-3 py-5 text-white ${styles.buttonRadius || 'rounded-full'} text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-lg active:scale-[0.98]`}
                                style={{ backgroundColor: primaryColor }}
                            >
                                <ShoppingBag size={18} /> Add to Cart
                            </button>

                            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-black/5">
                                {product.material && (
                                    <div>
                                        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Material</p>
                                        <p className="text-sm font-medium text-neutral-900">{product.material}</p>
                                    </div>
                                )}
                                {product.sku && (
                                    <div>
                                        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">SKU</p>
                                        <p className="text-sm font-medium text-neutral-900 uppercase tracking-wider">{product.sku}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Added to Cart Toast */}
            <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[150] transition-all duration-300 ${toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'}`}>
                <div className="bg-neutral-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-medium tracking-wide">
                    <CheckCircle2 size={16} className="text-green-400" />
                    {toastMessage}
                </div>
            </div>
        </div>
    );
}
