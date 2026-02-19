import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Grid, List, ChevronDown, ShoppingCart, Heart, Eye } from 'lucide-react';
import products from '../data/products.json';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

const Shop = () => {
    const { addToCart, toggleWishlist, wishlist } = useApp();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [priceRange, setPriceRange] = useState(5000);

    const categories = ['All', 'Gaming PCs', 'Components', 'Laptops', 'Accessories'];

    const filteredProducts = products.filter(p =>
        (category === 'All' || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        p.price <= priceRange
    );

    return (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter mb-2">LEVEL UP YOUR GEAR</h1>
                    <p className="text-gray-400">Showing {filteredProducts.length} high-performance items</p>
                </div>

                <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="bg-gaming-card border border-white/10 rounded-lg pl-12 pr-4 py-3 w-full sm:w-64 focus:border-gaming-accent transition-all outline-none"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="glass px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:border-gaming-accent transition-all">
                        <Filter size={18} />
                        <span className="text-sm font-bold uppercase">Filters</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                {/* Sidebar Filters */}
                <div className="lg:block hidden space-y-8">
                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Categories</h4>
                        <div className="space-y-2">
                            {categories.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setCategory(c)}
                                    className={`block w-full text-left px-4 py-2 rounded-lg transition-all text-sm ${category === c ? 'bg-gaming-accent text-gaming-dark font-bold' : 'hover:bg-white/5 text-gray-400'
                                        }`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Price Range</h4>
                        <input
                            type="range"
                            min="0"
                            max="5000"
                            step="100"
                            className="w-full h-1 bg-gaming-card rounded-lg appearance-none cursor-pointer accent-gaming-accent"
                            value={priceRange}
                            onChange={(e) => setPriceRange(parseInt(e.target.value))}
                        />
                        <div className="flex justify-between text-xs mt-2 text-gray-500 font-bold">
                            <span>$0</span>
                            <span>UP TO ${priceRange}</span>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="lg:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {filteredProducts.map((p) => (
                                <motion.div
                                    layout
                                    key={p.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="bg-gaming-card border border-white/5 rounded-2xl overflow-hidden group hover:border-gaming-accent/50 transition-all"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <img
                                            src={p.image}
                                            alt={p.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />

                                        {/* Quick Actions */}
                                        <div className="absolute top-4 right-4 flex flex-col space-y-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                            <button
                                                onClick={() => toggleWishlist(p)}
                                                className={`p-3 rounded-xl glass hover:bg-gaming-pink hover:text-white transition-all ${wishlist.find(item => item.id === p.id) ? 'text-gaming-pink' : ''
                                                    }`}
                                            >
                                                <Heart size={18} fill={wishlist.find(item => item.id === p.id) ? 'currentColor' : 'none'} />
                                            </button>
                                            <button className="p-3 rounded-xl glass hover:bg-gaming-accent hover:text-gaming-dark transition-all">
                                                <Eye size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-[10px] font-bold text-gaming-accent uppercase tracking-widest">{p.category}</span>
                                            <div className="flex items-center space-x-1 text-xs text-yellow-500">
                                                <span className="font-bold">{p.rating}</span>
                                                <span>★</span>
                                            </div>
                                        </div>
                                        <h3 className="text-lg font-bold mb-4 line-clamp-1">{p.name}</h3>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xl font-black">${p.price}</span>
                                            <button
                                                onClick={() => addToCart(p)}
                                                className="p-3 bg-gaming-accent text-gaming-dark rounded-xl hover:shadow-[0_0_15px_rgba(0,242,255,0.5)] transition-all font-bold"
                                            >
                                                <ShoppingCart size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;
