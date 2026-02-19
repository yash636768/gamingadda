import React from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useApp();

    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 1000 ? 0 : 50;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    if (cart.length === 0) {
        return (
            <div className="pt-40 pb-20 text-center max-w-7xl mx-auto px-4">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/5 mb-6 text-gray-600">
                    <ShoppingBag size={48} />
                </div>
                <h1 className="text-4xl font-black tracking-tighter mb-4 uppercase">Your cart is empty</h1>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">Looks like you haven't added anything to your arsenal yet. Level up your setup today!</p>
                <Link to="/shop" className="px-8 py-4 bg-gaming-accent text-gaming-dark font-black rounded-xl hover:animate-glow transition-all inline-block">
                    GO TO STORE
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-black tracking-tighter mb-12 flex items-center space-x-4">
                <ShoppingBag className="text-gaming-accent" size={32} />
                <span>YOUR ARSENAL ({cart.length})</span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    <AnimatePresence>
                        {cart.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-gaming-card border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 group hover:border-gaming-accent/30 transition-all"
                            >
                                <img src={item.image} className="w-24 h-24 rounded-xl object-cover" alt={item.name} />

                                <div className="flex-grow text-center md:text-left">
                                    <span className="text-[10px] font-black text-gaming-accent uppercase tracking-widest">{item.category}</span>
                                    <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                                    <p className="text-gray-500 text-sm">{item.brand}</p>
                                </div>

                                <div className="flex items-center space-x-4 bg-gaming-dark p-2 rounded-xl border border-white/5">
                                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-gaming-accent transition-colors">
                                        <Minus size={16} />
                                    </button>
                                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-gaming-accent transition-colors">
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <div className="text-right">
                                    <div className="text-xl font-black">${(item.price * item.quantity).toLocaleString()}</div>
                                    {item.quantity > 1 && <div className="text-xs text-gray-500">${item.price} each</div>}
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-3 text-gray-600 hover:text-gaming-pink hover:bg-gaming-pink/10 rounded-xl transition-all"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="glass rounded-2xl p-8 sticky top-24 border border-white/10">
                        <h2 className="text-xl font-black mb-8 pb-4 border-b border-white/5">ORDER SUMMARY</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal</span>
                                <span className="text-white font-bold">${subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Shipping</span>
                                <span className={shipping === 0 ? 'text-gaming-green font-bold' : 'text-white font-bold'}>
                                    {shipping === 0 ? 'FREE' : `$${shipping}`}
                                </span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Estimated Tax</span>
                                <span className="text-white font-bold">${tax.toFixed(2)}</span>
                            </div>
                            <div className="pt-4 border-t border-white/5 flex justify-between">
                                <span className="text-lg font-black tracking-widest">TOTAL</span>
                                <span className="text-2xl font-black text-gaming-accent">${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center space-x-3 text-xs text-gray-500 italic">
                                <Truck size={14} className="text-gaming-accent" />
                                <span>Orders over $1,000 qualify for FREE Priority Shipping</span>
                            </div>
                            <div className="flex items-center space-x-3 text-xs text-gray-500 italic">
                                <ShieldCheck size={14} className="text-gaming-accent" />
                                <span>2-Year Premium Manufacturer Warranty Included</span>
                            </div>
                        </div>

                        <button className="w-full py-4 bg-white text-gaming-dark font-black rounded-xl hover:bg-gaming-accent hover:animate-glow transition-all flex items-center justify-center space-x-2">
                            <span>PROCEED TO CHECKOUT</span>
                            <ArrowRight size={20} />
                        </button>

                        <div className="mt-6 flex justify-center space-x-4">
                            {/* Payment Icons Placeholder */}
                            <div className="flex gap-2">
                                {[1, 2, 3, 4].map(i => <div key={i} className="w-10 h-6 bg-white/10 rounded" />)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
