import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Scale, ShoppingCart, Info, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Compare = () => {
    const { compareList, removeFromCompare, addToCart } = useApp();

    if (compareList.length === 0) {
        return (
            <div className="pt-40 pb-20 text-center max-w-7xl mx-auto px-4">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/5 mb-6 text-gray-600">
                    <Scale size={48} />
                </div>
                <h1 className="text-4xl font-black tracking-tighter mb-4 uppercase">No products to compare</h1>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">Select up to 4 products from the store to compare their specs and performance side-by-side.</p>
                <Link to="/shop" className="px-8 py-4 bg-gaming-accent text-gaming-dark font-black rounded-xl hover:animate-glow transition-all inline-block">
                    GO TO STORE
                </Link>
            </div>
        );
    }

    const allSpecs = Array.from(new Set(compareList.flatMap(p => Object.keys(p.specs || {}))));

    return (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 overflow-x-auto">
            <h1 className="text-4xl font-black tracking-tighter mb-12 flex items-center space-x-4">
                <Scale className="text-gaming-accent" size={32} />
                <span>COMPARE GEAR ({compareList.length}/4)</span>
            </h1>

            <table className="w-full min-w-[800px] border-collapse">
                <thead>
                    <tr>
                        <th className="p-4 w-1/5 text-left bg-gaming-dark sticky left-0 z-20"></th>
                        {compareList.map(product => (
                            <th key={product.id} className="p-6 bg-gaming-card border border-white/5 relative z-10 min-w-[200px]">
                                <button
                                    onClick={() => removeFromCompare(product.id)}
                                    className="absolute top-4 right-4 text-gray-500 hover:text-gaming-pink"
                                >
                                    <X size={18} />
                                </button>
                                <img src={product.image} className="w-full aspect-video object-cover rounded-xl mb-4" alt="" />
                                <h3 className="font-bold text-sm mb-2">{product.name}</h3>
                                <div className="text-xl font-black mb-4">${product.price}</div>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="w-full py-2 bg-gaming-accent text-gaming-dark rounded-lg font-bold text-xs hover:scale-[1.02] transition-all"
                                >
                                    ADD TO CART
                                </button>
                            </th>
                        ))}
                        {/* Fill empty slots */}
                        {Array.from({ length: 4 - compareList.length }).map((_, i) => (
                            <th key={i} className="p-6 bg-gaming-card/30 border border-white/5 border-dashed">
                                <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-4 py-12">
                                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-700 flex items-center justify-center">
                                        <Scale size={20} />
                                    </div>
                                    <Link to="/shop" className="text-[10px] font-black uppercase tracking-widest hover:text-white">Add Product</Link>
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    <tr className="bg-gaming-dark">
                        <td className="p-4 font-black text-xs uppercase tracking-widest text-gaming-accent sticky left-0 bg-gaming-dark z-20">Brand</td>
                        {compareList.map(p => <td key={p.id} className="p-6 text-center text-sm font-bold">{p.brand}</td>)}
                        {Array.from({ length: 4 - compareList.length }).map((_, i) => <td key={i}></td>)}
                    </tr>
                    {allSpecs.map(spec => (
                        <tr key={spec}>
                            <td className="p-4 text-xs font-bold text-gray-500 uppercase tracking-widest sticky left-0 bg-gaming-dark z-20">{spec}</td>
                            {compareList.map(p => (
                                <td key={p.id} className="p-6 text-center text-sm">
                                    {p.specs?.[spec] || <span className="text-gray-700">—</span>}
                                </td>
                            ))}
                            {Array.from({ length: 4 - compareList.length }).map((_, i) => <td key={i}></td>)}
                        </tr>
                    ))}
                    <tr>
                        <td className="p-4 text-xs font-bold text-gray-500 uppercase tracking-widest sticky left-0 bg-gaming-dark z-20">Performance</td>
                        {compareList.map(p => (
                            <td key={p.id} className="p-6">
                                <div className="flex flex-col items-center space-y-2">
                                    <div className="flex items-center space-x-1 text-yellow-500 font-black">
                                        <span>{p.rating}</span>
                                        <span>★</span>
                                    </div>
                                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(p.rating / 5) * 100}%` }}
                                            className="h-full bg-gaming-accent"
                                        />
                                    </div>
                                </div>
                            </td>
                        ))}
                        {Array.from({ length: 4 - compareList.length }).map((_, i) => <td key={i}></td>)}
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Compare;
