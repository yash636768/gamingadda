import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingCart, Trash2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Wishlist = () => {
    const { wishlist, toggleWishlist, addToCart } = useApp();

    if (wishlist.length === 0) {
        return (
            <div className="pt-40 pb-20 text-center max-w-7xl mx-auto px-4">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/5 mb-6 text-gray-600">
                    <Heart size={48} />
                </div>
                <h1 className="text-4xl font-black tracking-tighter mb-4 uppercase">Your wishlist is empty</h1>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">Tag your favorite gear and keep them close. Your dream setup starts with a single wish.</p>
                <Link to="/shop" className="px-8 py-4 bg-gaming-accent text-gaming-dark font-black rounded-xl hover:animate-glow transition-all inline-block">
                    GO TO STORE
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-black tracking-tighter mb-12 flex items-center space-x-4">
                <Heart className="text-gaming-pink fill-current" size={32} />
                <span>MY WISHLIST ({wishlist.length})</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                    {wishlist.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-gaming-card border border-white/5 rounded-2xl overflow-hidden group hover:border-gaming-pink/50 transition-all"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img src={item.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={item.name} />
                                <button
                                    onClick={() => toggleWishlist(item)}
                                    className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-lg hover:bg-gaming-pink transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <div className="p-5">
                                <span className="text-[10px] font-black text-gaming-pink uppercase tracking-widest">{item.category}</span>
                                <h3 className="font-bold mb-3 truncate">{item.name}</h3>
                                <div className="flex justify-between items-center mb-5">
                                    <span className="text-xl font-black">${item.price}</span>
                                    <div className="flex items-center space-x-1 text-xs text-yellow-500">
                                        <span>{item.rating}</span>
                                        <span>★</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => addToCart(item)}
                                    className="w-full py-3 bg-white/5 border border-white/10 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-gaming-accent hover:text-gaming-dark hover:border-gaming-accent transition-all"
                                >
                                    <ShoppingCart size={18} />
                                    <span>ADD TO CART</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Featured Suggestion */}
            <div className="mt-20 p-12 bg-gradient-to-r from-gaming-dark to-gray-900 border border-white/5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black tracking-tighter mb-4">WANT EXPERT ADVICE?</h2>
                    <p className="text-gray-400 max-w-md">Our pro-builders can help you pick the perfect combination for your specific gaming needs.</p>
                </div>
                <Link to="/builder" className="px-10 py-5 bg-gaming-accent text-gaming-dark font-black rounded-xl hover:animate-glow whitespace-nowrap">
                    OPEN PC BUILDER
                </Link>
            </div>
        </div>
    );
};

export default Wishlist;
