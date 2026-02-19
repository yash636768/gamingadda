import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, HardDrive, CheckCircle2, AlertTriangle, Trash2, PlusCircle, Settings, Zap, DollarSign } from 'lucide-react';
import products from '../../data/products.json';
import { useBuilder } from '../../context/BuilderContext';
import { useApp } from '../../context/AppContext';

const categories = [
    { id: 'cpu', name: 'CPU', icon: Cpu },
    { id: 'motherboard', name: 'Motherboard', icon: Settings },
    { id: 'gpu', name: 'GPU', icon: Zap },
    { id: 'psu', name: 'Power Supply', icon: Zap },
    { id: 'case', name: 'Case', icon: Settings },
    { id: 'ram', name: 'RAM', icon: Settings },
    { id: 'storage', name: 'Storage', icon: HardDrive }
];

const PCBuilder = () => {
    const { build, selectPart, totalPrice, estimatedPower, checkCompatibility, resetBuild } = useBuilder();
    const { addToCart } = useApp();
    const [activeCategory, setActiveCategory] = useState('cpu');
    const [showSummary, setShowSummary] = useState(false);

    const filteredProducts = products.filter(p => p.subCategory === activeCategory);
    const issues = checkCompatibility();

    const handleAddToCart = () => {
        Object.values(build).forEach(part => {
            if (part) addToCart(part);
        });
        // Notification logic
    };

    return (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Builder Interface */}
                <div className="lg:w-2/3">
                    <div className="mb-8">
                        <h1 className="text-4xl font-black tracking-tighter mb-2">PC BUILDER</h1>
                        <p className="text-gray-400 font-medium">Select parts to build your custom gaming rig</p>
                    </div>

                    {/* Stepper */}
                    <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar mb-8">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`flex-shrink-0 px-6 py-4 rounded-xl flex items-center space-x-3 transition-all ${activeCategory === cat.id ? 'bg-gaming-accent text-gaming-dark font-bold' : 'glass hover:bg-white/5 text-gray-400'
                                    } ${build[cat.id] ? 'border-r-4 border-gaming-green' : ''}`}
                            >
                                <cat.icon size={20} />
                                <span>{cat.name}</span>
                                {build[cat.id] && <CheckCircle2 size={16} className="text-gaming-dark" />}
                            </button>
                        ))}
                    </div>

                    {/* Part Selection Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredProducts.map((p) => (
                            <div
                                key={p.id}
                                className={`p-4 rounded-2xl border transition-all cursor-pointer ${build[activeCategory]?.id === p.id
                                    ? 'bg-gaming-accent/10 border-gaming-accent shadow-[0_0_15px_rgba(0,242,255,0.1)]'
                                    : 'bg-gaming-card border-white/5 hover:border-white/20'
                                    }`}
                                onClick={() => selectPart(activeCategory, p)}
                            >
                                <div className="flex items-center space-x-4">
                                    <img src={p.image} className="w-20 h-20 rounded-lg object-cover" alt="" />
                                    <div className="flex-grow">
                                        <h3 className="font-bold text-sm mb-1">{p.name}</h3>
                                        <p className="text-xs text-gray-500 mb-2">{p.brand}</p>
                                        <div className="flex justify-between items-center">
                                            <span className="font-black text-gaming-accent">${p.price}</span>
                                            <button className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white">View Specs</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar Summary */}
                <div className="lg:w-1/3">
                    <div className="glass rounded-2xl p-6 sticky top-24 border border-white/10">
                        <h2 className="text-xl font-black mb-6 flex items-center justify-between">
                            BUILD SUMMARY
                            <button onClick={resetBuild} className="text-xs text-gaming-pink hover:underline uppercase">Reset</button>
                        </h2>

                        {/* Price & Power Metrics */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-gaming-dark p-4 rounded-xl border border-white/5">
                                <div className="flex items-center space-x-2 text-gaming-accent mb-1">
                                    <DollarSign size={16} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Total Price</span>
                                </div>
                                <div className="text-2xl font-black">${totalPrice}</div>
                            </div>
                            <div className="bg-gaming-dark p-4 rounded-xl border border-white/5">
                                <div className="flex items-center space-x-2 text-gaming-green mb-1">
                                    <Zap size={16} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Est. Power</span>
                                </div>
                                <div className="text-2xl font-black">{estimatedPower}W</div>
                            </div>
                        </div>

                        {/* Selected Parts List */}
                        <div className="space-y-3 mb-8">
                            {categories.map(cat => (
                                <div key={cat.id} className="flex items-center justify-between text-sm py-2 border-b border-white/5 last:border-0">
                                    <span className="text-gray-500 font-medium">{cat.name}</span>
                                    {build[cat.id] ? (
                                        <div className="flex items-center space-x-3">
                                            <span className="font-bold truncate max-w-[120px]">{build[cat.id].name}</span>
                                            <button onClick={() => selectPart(cat.id, null)} className="text-gray-600 hover:text-gaming-pink">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-gray-700 italic">Not selected</span>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Compatibility Alerts */}
                        {issues.length > 0 && (
                            <div className="mb-8 p-4 bg-gaming-pink/10 border border-gaming-pink/30 rounded-xl space-y-2">
                                <div className="flex items-center space-x-2 text-gaming-pink uppercase font-black text-[10px]">
                                    <AlertTriangle size={14} />
                                    <span>Compatibility Issues Found</span>
                                </div>
                                {issues.map((issue, i) => (
                                    <p key={i} className="text-xs text-gray-300 leading-tight">• {issue}</p>
                                ))}
                            </div>
                        )}

                        <button
                            onClick={handleAddToCart}
                            disabled={!build.cpu || !build.gpu || issues.length > 0}
                            className={`w-full py-4 rounded-xl font-black transition-all ${(!build.cpu || !build.gpu || issues.length > 0)
                                ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                : 'bg-gaming-accent text-gaming-dark hover:animate-glow hover:shadow-[0_0_20px_rgba(0,242,255,0.4)]'
                                }`}
                        >
                            ADD ALL TO CART
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PCBuilder;
