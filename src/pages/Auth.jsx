import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, TrendingUp, Cpu, Layout, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="pt-28 pb-20 min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gaming-accent/5 rounded-full blur-[150px] -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="glass rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
                    {/* Accent Line */}
                    <div className={`absolute top-0 left-0 right-0 h-1 transition-all duration-500 ${isLogin ? 'bg-gaming-accent' : 'bg-gaming-purple'}`} />

                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-black tracking-tighter mb-2 uppercase italic">
                            {isLogin ? 'Welcome Back' : 'Join the Arena'}
                        </h1>
                        <p className="text-gray-500 font-medium">
                            {isLogin ? 'Access your gaming profile' : 'Start your pro-gaming journey'}
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Callsign (Name)</label>
                                <div className="relative">
                                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        placeholder="E.g. Ninja88"
                                        className="w-full bg-gaming-dark/50 border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:border-gaming-purple outline-none transition-all placeholder:text-gray-700"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="email"
                                    placeholder="name@nexus.com"
                                    className={`w-full bg-gaming-dark/50 border border-white/5 rounded-xl py-4 pl-12 pr-4 outline-none transition-all placeholder:text-gray-700 ${isLogin ? 'focus:border-gaming-accent' : 'focus:border-gaming-purple'}`}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Password</label>
                                {isLogin && <button className="text-[10px] font-black text-gaming-accent hover:underline">FORGOT?</button>}
                            </div>
                            <div className="relative">
                                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    className={`w-full bg-gaming-dark/50 border border-white/5 rounded-xl py-4 pl-12 pr-12 outline-none transition-all placeholder:text-gray-700 ${isLogin ? 'focus:border-gaming-accent' : 'focus:border-gaming-purple'}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button className={`w-full py-4 rounded-xl font-black transition-all shadow-lg active:scale-[0.98] ${isLogin
                                ? 'bg-gaming-accent text-gaming-dark hover:shadow-[0_0_20px_rgba(0,242,255,0.4)]'
                                : 'bg-gaming-purple text-white hover:shadow-[0_0_20px_rgba(188,19,254,0.4)]'
                            }`}>
                            {isLogin ? 'LAUNCH PROFILE' : 'CREATE ACCOUNT'}
                        </button>
                    </form>

                    <div className="mt-8 text-center space-y-4">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-gaming-dark px-4 text-gray-700 font-bold">Or sync with</span></div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center space-x-2 py-3 glass rounded-xl hover:border-white/20 transition-all text-xs font-bold">
                                <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center text-[10px] text-black">G</div>
                                <span>GOOGLE</span>
                            </button>
                            <button className="flex items-center justify-center space-x-2 py-3 glass rounded-xl hover:border-white/20 transition-all text-xs font-bold">
                                <div className="w-4 h-4 bg-[#1877F2] rounded-sm flex items-center justify-center text-[10px] text-white">f</div>
                                <span>FACEBOOK</span>
                            </button>
                        </div>

                        <p className="text-sm text-gray-500 font-medium">
                            {isLogin ? "New to GameX?" : "Already a member?"}{' '}
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className={`font-black hover:underline ${isLogin ? 'text-gaming-accent' : 'text-gaming-purple'}`}
                            >
                                {isLogin ? 'Sign up now' : 'Log in here'}
                            </button>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
