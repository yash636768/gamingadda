import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingCart, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const RecentlyViewed = () => {
    const { recentlyViewed, addToCart } = useApp();

    if (recentlyViewed.length === 0) return null;

    return (
        <section className="py-20 max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
                <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gaming-purple/10 rounded-xl text-gaming-purple">
                        <Eye size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black tracking-tighter uppercase">Recently Viewed</h2>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Continue where you left off</p>
                    </div>
                </div>
                <Link to="/shop" className="text-xs font-black uppercase tracking-widest text-gray-500 hover:text-gaming-accent transition-all flex items-center space-x-1">
                    <span>View All</span>
                    <ChevronRight size={14} />
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {recentlyViewed.slice(0, 5).map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Link
                            to={`/product/${product.id}`}
                            className="block bg-gaming-card border border-white/5 rounded-2xl overflow-hidden group hover:border-gaming-purple/40 transition-all"
                        >
                            <div className="aspect-square overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="text-sm font-bold line-clamp-1 mb-1">{product.name}</h3>
                                <div className="flex justify-between items-center">
                                    <span className="font-black text-gaming-accent">${product.price}</span>
                                    <button
                                        onClick={(e) => { e.preventDefault(); addToCart(product); }}
                                        className="p-2 rounded-lg glass hover:bg-gaming-accent hover:text-gaming-dark transition-all"
                                    >
                                        <ShoppingCart size={14} />
                                    </button>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default RecentlyViewed;
