import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Cpu, User, Search, Menu, X, Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { cart, wishlist } = useApp();
    const { isDark, toggleTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { to: '/shop', label: 'STORE' },
        { to: '/builder', label: 'PC BUILDER' },
        { to: '/compare', label: 'COMPARE' },
        { to: '/fps', label: 'FPS ESTIMATOR' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2 group">
                    <div className="w-10 h-10 bg-gaming-accent rounded-lg flex items-center justify-center group-hover:animate-pulse">
                        <Cpu className="text-gaming-dark" />
                    </div>
                    <span className="text-2xl font-black tracking-tighter neon-text">GAMEX</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
                    {navLinks.map(link => (
                        <Link key={link.to} to={link.to} className="hover:text-gaming-accent transition-colors">
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-4">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg glass hover:border-gaming-accent transition-all"
                        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        <AnimatePresence mode="wait">
                            {isDark ? (
                                <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                    <Sun size={18} className="text-yellow-400" />
                                </motion.div>
                            ) : (
                                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                    <Moon size={18} className="text-gaming-purple" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>

                    <button className="hidden sm:block hover:text-gaming-accent transition-colors">
                        <Search size={20} />
                    </button>
                    <Link to="/wishlist" className="relative hover:text-gaming-accent transition-colors">
                        <Heart size={20} />
                        {wishlist.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-gaming-pink text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {wishlist.length}
                            </span>
                        )}
                    </Link>
                    <Link to="/cart" className="relative hover:text-gaming-accent transition-colors">
                        <ShoppingCart size={20} />
                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-gaming-accent text-gaming-dark text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {cart.reduce((acc, item) => acc + item.quantity, 0)}
                            </span>
                        )}
                    </Link>
                    <Link to="/auth" className="hidden sm:flex items-center space-x-1 glass px-4 py-2 rounded-full text-xs hover:border-gaming-accent transition-all">
                        <User size={16} />
                        <span>LOGIN</span>
                    </Link>

                    {/* Mobile menu button */}
                    <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden overflow-hidden border-t border-white/5 glass"
                    >
                        <div className="px-4 py-4 space-y-2">
                            {navLinks.map(link => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-3 px-4 rounded-lg hover:bg-white/5 text-sm font-bold transition-all"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
