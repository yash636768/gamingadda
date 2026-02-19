import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Cpu, Zap, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gaming-accent/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gaming-purple/20 rounded-full blur-[120px] animate-pulse delay-1000" />

            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center space-x-2 glass px-3 py-1 rounded-full text-xs font-bold text-gaming-accent mb-6 border border-gaming-accent/30">
                        <Zap size={14} />
                        <span>LEVEL UP YOUR SETUP</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
                        UNLEASH <br />
                        <span className="neon-text">ULTIMATE</span> <br />
                        POWER
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
                        Experience gaming like never before with high-performance PCs built for the next generation of play.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/shop"
                            className="px-8 py-4 bg-gaming-accent text-gaming-dark font-black rounded-lg flex items-center justify-center space-x-2 hover:animate-glow transition-all active:scale-95"
                        >
                            <span>SHOP NOW</span>
                            <ChevronRight size={20} />
                        </Link>
                        <Link
                            to="/builder"
                            className="px-8 py-4 glass border border-white/10 font-black rounded-lg flex items-center justify-center hover:border-gaming-accent transition-all active:scale-95"
                        >
                            CUSTOM BUILD
                        </Link>
                    </div>

                    <div className="mt-12 grid grid-cols-3 gap-8">
                        <div className="space-y-1">
                            <div className="text-2xl font-black text-white">500+</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Components</div>
                        </div>
                        <div className="space-y-1">
                            <div className="text-2xl font-black text-white">24/7</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Expert Support</div>
                        </div>
                        <div className="space-y-1">
                            <div className="text-2xl font-black text-white">FREE</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Global Shipping</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative"
                >
                    <div className="relative z-10">
                        <img
                            src="https://images.unsplash.com/photo-1587202372470-61015159fc50?auto=format&fit=crop&q=80&w=1000"
                            alt="Ultimate Gaming PC"
                            className="rounded-2xl shadow-2xl border border-white/10"
                        />
                        {/* Floating Specs Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="absolute -top-6 -right-6 glass p-6 rounded-2xl border border-gaming-accent/50 shadow-[0_0_15px_rgba(0,242,255,0.3)]"
                        >
                            <div className="flex items-center space-x-3 mb-2">
                                <Cpu className="text-gaming-accent" size={24} />
                                <span className="font-black text-sm uppercase italic">RTX 4090 READY</span>
                            </div>
                            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">
                                Peak Performance <br /> 4K Ultra Gaming
                            </div>
                            <div className="mt-4 flex -space-x-2">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-6 h-6 rounded-full border-2 border-gaming-dark bg-gray-800" />
                                ))}
                                <div className="w-6 h-6 rounded-full border-2 border-gaming-dark bg-gaming-accent flex items-center justify-center text-[8px] font-bold text-gaming-dark">
                                    +12k
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Glowing ring behind image */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gaming-accent/20 rounded-full blur-[100px] -z-10" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
