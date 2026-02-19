import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Shield, Truck, RotateCcw, Star, ChevronLeft, ChevronRight, Scale } from 'lucide-react';
import products from '../data/products.json';
import { useApp } from '../context/AppContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart, toggleWishlist, wishlist, addToRecentlyViewed, addToCompare, compareList } = useApp();
    const [activeTab, setActiveTab] = useState('specs');

    const product = products.find(p => p.id === id);

    useEffect(() => {
        if (product) {
            addToRecentlyViewed(product);
        }
    }, [id, product]);

    if (!product) {
        return <div className="pt-40 text-center"><h1>Product not found</h1><button onClick={() => navigate('/shop')}>Back to store</button></div>;
    }

    const inWishlist = wishlist.find(item => item.id === product.id);
    const inCompare = compareList.find(item => item.id === product.id);

    return (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
            {/* Breadcrumb / Back */}
            <button
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2 text-gray-500 hover:text-gaming-accent transition-all mb-8 font-bold text-xs uppercase"
            >
                <ChevronLeft size={16} />
                <span>Back to results</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Gallery */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="aspect-square rounded-3xl overflow-hidden border border-white/5 bg-gaming-card"
                    >
                        <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                    </motion.div>

                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/5 glass cursor-pointer hover:border-gaming-accent/50 transition-all opacity-50 hover:opacity-100">
                                <img src={product.image} className="w-full h-full object-cover" alt="" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="space-y-8">
                    <div>
                        <div className="flex items-center space-x-2 text-gaming-accent mb-4">
                            <span className="text-xs font-black uppercase tracking-[0.2em]">{product.brand}</span>
                            <span className="text-gray-700">/</span>
                            <span className="text-xs font-black uppercase tracking-[0.2em]">{product.category}</span>
                        </div>
                        <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none uppercase">{product.name}</h1>
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-1 text-yellow-500">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <Star key={star} size={16} fill={star <= Math.floor(product.rating) ? 'currentColor' : 'none'} />
                                ))}
                                <span className="ml-2 font-bold text-sm">{product.rating} (128 reviews)</span>
                            </div>
                            <span className="text-gaming-green text-xs font-bold uppercase tracking-widest px-3 py-1 bg-gaming-green/10 rounded-full">In Stock</span>
                        </div>
                    </div>

                    <p className="text-gray-400 text-lg leading-relaxed">{product.description}</p>

                    <div className="flex items-baseline space-x-4">
                        <span className="text-5xl font-black">${product.price}</span>
                        <span className="text-gray-600 line-through text-xl">${Math.round(product.price * 1.2)}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => addToCart(product)}
                            className="flex-grow py-5 bg-gaming-accent text-gaming-dark font-black rounded-2xl flex items-center justify-center space-x-3 hover:animate-glow transition-all active:scale-[0.98]"
                        >
                            <ShoppingCart size={22} />
                            <span>ACQUIRE GEAR</span>
                        </button>
                        <div className="flex gap-4">
                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`p-5 rounded-2xl border transition-all ${inWishlist ? 'bg-gaming-pink border-gaming-pink text-white' : 'glass border-white/10 text-gray-400 hover:text-white'}`}
                            >
                                <Heart size={22} fill={inWishlist ? 'currentColor' : 'none'} />
                            </button>
                            <button
                                onClick={() => addToCompare(product)}
                                className={`p-5 rounded-2xl border transition-all ${inCompare ? 'bg-white border-white text-gaming-dark' : 'glass border-white/10 text-gray-400 hover:text-white'}`}
                            >
                                <Scale size={22} />
                            </button>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5">
                        <div className="text-center space-y-2">
                            <div className="w-10 h-10 glass rounded-full flex items-center justify-center mx-auto text-gaming-accent"><Truck size={20} /></div>
                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest leading-tight">Priority <br /> Shipping</p>
                        </div>
                        <div className="text-center space-y-2">
                            <div className="w-10 h-10 glass rounded-full flex items-center justify-center mx-auto text-gaming-accent"><Shield size={20} /></div>
                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest leading-tight">2 Year <br /> Warranty</p>
                        </div>
                        <div className="text-center space-y-2">
                            <div className="w-10 h-10 glass rounded-full flex items-center justify-center mx-auto text-gaming-accent"><RotateCcw size={20} /></div>
                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest leading-tight">30-Day <br /> Returns</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs / Detailed Specs */}
            <div className="mt-32">
                <div className="flex space-x-12 border-b border-white/5 mb-12">
                    {['specs', 'reviews', 'shipping'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === tab ? 'text-white' : 'text-gray-600 hover:text-white'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-gaming-accent" />}
                        </button>
                    ))}
                </div>

                <div className="min-h-[200px]">
                    {activeTab === 'specs' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-4">
                            {Object.entries(product.specs || {}).map(([key, value]) => (
                                <div key={key} className="flex justify-between py-4 border-b border-white/5">
                                    <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{key}</span>
                                    <span className="font-bold">{value}</span>
                                </div>
                            ))}
                        </div>
                    )}
                    {activeTab === 'reviews' && (
                        <div className="text-center py-12 text-gray-600 italic">No reviews yet for this product. Be the first to review!</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
